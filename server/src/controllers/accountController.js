import crypto from "crypto";
import validator from "validator";
import AuthToken from "../models/AuthToken.js";

import User from "../models/User.js";
import Session from "../models/Session.js";

import { hashPassword } from "../utils/password.js";

import { sendEmail } from "../services/emailService.js";

import {
    createAccountToken,
    consumeAccountToken
} from "../services/accountTokenService.js";

import {
    verificationTemplate,
    passwordResetTemplate
} from "../services/emailTemplates.js";

const FRONTEND_URL = process.env.FRONTEND_URL;

const makeUrl = (path, token) => {
    const url = new URL(path, FRONTEND_URL);
    url.searchParams.set("token", token);
    return url.toString();
};

// 1. VERIFY EMAIL
export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.body;

        const authToken = await consumeAccountToken(
            token,
            "verify-email"
        );

        if (!authToken) {
            return res.status(400).json({
                message: "Verification link is invalid or expired"
            });
        }

        const user = await User.findOneAndUpdate(
            {
                _id: authToken.userId,
                emailVerified: false
            },
            {
                $set: {
                    emailVerified: true,
                    emailVerifiedAt: new Date()
                }
            },
            {
                new: true
            }
        );

        if (!user) {
            return res.status(400).json({
                message: "Account is already verified or unavailable"
            });
        }

        return res.json({
            success: true,
            message: "Email verified successfully",
            profileCompleted: user.profileCompleted
        });

    } catch (error) {
        console.error("Email verification:", error);

        return res.status(500).json({
            message: "Verification failed"
        });
    }
};

// RESEND VERIFICATION EMAIL

export const resendVerification = async (req, res) => {
    const genericResponse = {
        success: true,
        message: "If an eligible account exists, a verification email will be sent."
    };

    try {
        const email = req.body.email;

        if (
            typeof email !== "string" ||
            !validator.isEmail(email.trim())
        ) {
            return res.json(genericResponse);
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail,
            emailVerified: false
        });

        if (!user) {
            return res.json(genericResponse);
        }

        const now = new Date();
        const cooldown = 60 * 1000;

        if (
            user.verificationEmailSentAt &&
            now - user.verificationEmailSentAt < cooldown
        ) {
            return res.json(genericResponse);
        }

        // Atomically reserve the resend window
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: user._id,
                emailVerified: false,
                $or: [
                    { verificationEmailSentAt: null },
                    {
                        verificationEmailSentAt: {
                            $lte: new Date(now.getTime() - cooldown)
                        }
                    }
                ]
            },
            {
                $set: {
                    verificationEmailSentAt: now
                }
            },
            {
                new: true
            }
        );

        if (!updatedUser) {
            return res.json(genericResponse);
        }

        // Delete previous verification tokens
        await AuthToken.deleteMany({
            userId: user._id,
            purpose: "verify-email"
        });

        // Generate fresh verification token
        const token = await createAccountToken(
            user._id,
            "verify-email",
            30
        );

        const url = makeUrl("/verify-email", token);

        // Send verification email
        await sendEmail({
            to: user.email,
            subject: "Verify your NOCK account",
            html: verificationTemplate(user.name, url)
        });

        return res.json(genericResponse);

    } catch (error) {
        console.error("Resend verification error:", error);

        return res.json(genericResponse);
    }
};


// 3. FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
    const genericResponse = {
        message: "If an account exists for this email, password reset instructions will be sent."
    };

    try {
        const email = req.body.email;

        if (
            typeof email !== "string" ||
            !validator.isEmail(email)
        ) {
            return res.json(genericResponse);
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
            emailVerified: true
        });

        if (!user) {
            return res.json(genericResponse);
        }

        await AuthToken.deleteMany({
            userId: user._id,
            purpose: "reset-password"
        });

        const token = await createAccountToken(
            user._id,
            "reset-password",
            15
        );

        const url = makeUrl(
            "/reset-password",
            token
        );

        await sendEmail({
            to: user.email,
            subject: "Reset your NOCK password",
            html: passwordResetTemplate(user.name, url)
        });

        return res.json(genericResponse);

    } catch (error) {
        console.error("Forgot password:", error);

        // Keep response generic.
        return res.json(genericResponse);
    }
};

// 4. RESET PASSWORD
export const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;

        if (
            typeof password !== "string" ||
            password.length < 10 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                message: "Password must be at least 10 characters and no more than 72 UTF-8 bytes"
            });
        }

        const authToken = await consumeAccountToken(
            token,
            "reset-password"
        );

        if (!authToken) {
            return res.status(400).json({
                message: "Reset link is invalid or expired"
            });
        }

        const passwordHash = await hashPassword(password);

        const user = await User.findOneAndUpdate(
            {
                _id: authToken.userId,
                emailVerified: true
            },
            {
                $set: { passwordHash }
            },
            {
                new: true
            }
        );

        if (!user) {
            return res.status(400).json({
                message: "Account unavailable"
            });
        }

        // Revoke all sessions on every device.
        await Session.updateMany(
            {
                userId: user._id,
                revokedAt: null
            },
            {
                $set: {
                    revokedAt: new Date()
                }
            }
        );

        // Invalidate other password reset links.
        await AuthToken.deleteMany({
            userId: user._id,
            purpose: "reset-password"
        });

        return res.json({
            success: true,
            message: "Password changed. Please sign in again."
        });

    } catch (error) {
        console.error("Reset password:", error);

        return res.status(500).json({
            message: "Could not reset password"
        });
    }
};

// 5. COMPLETE PROFILE
export const completeProfile = async (req, res) => {
    try {
        const { country, city, age } = req.body;

        if (
            typeof country !== "string" ||
            typeof city !== "string" ||
            !Number.isInteger(age) ||
            age < 13 ||
            age > 120 ||
            country.trim().length < 2 ||
            country.trim().length > 100 ||
            city.trim().length < 2 ||
            city.trim().length > 100
        ) {
            return res.status(400).json({
                message: "Please provide valid profile information"
            });
        }

        const user = await User.findOneAndUpdate(
            {
                _id: req.user.id,
                emailVerified: true
            },
            {
                $set: {
                    country: country.trim(),
                    city: city.trim(),
                    age,
                    profileCompleted: true
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "Verified account not found"
            });
        }

        return res.json({
            success: true,
            message: "Profile completed successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profileImage: user.profileImage,
                country: user.country,
                city: user.city,
                age: user.age,
                emailVerified: user.emailVerified,
                profileCompleted: user.profileCompleted
            }
        });

    } catch (error) {
        console.error("Profile onboarding:", error);

        return res.status(500).json({
            message: "Profile update failed"
        });
    }
};