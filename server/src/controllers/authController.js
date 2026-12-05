import User from "../models/User.js";
import Session from "../models/Session.js";
import {
    createAccountToken
} from "../services/accountTokenService.js";

import {
    sendEmail
} from "../services/emailService.js";

import {
    verificationTemplate
} from "../services/emailTemplates.js";
import {
    hashPassword,
    comparePassword
} from "../utils/password.js";

import {
    createAccessToken,
    createSession,
    rotateSession,
    revokeSession,
    clearRefreshCookie
} from "../services/tokenService.js";

import { verifyGoogleToken } from "../services/googleAuth.js";

import validator from "validator";

const COOKIE_NAME =
    process.env.COOKIE_NAME || "nock_refresh";

const safeUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage,
    country: user.country,
    city: user.city,
    age: user.age,
    emailVerified: user.emailVerified,
    profileCompleted: user.profileCompleted,
    authProvider: user.authProvider
});

const sendLoginResponse = async (user, res) => {
    const accessToken = createAccessToken(user);

    await createSession(user._id, res);

    return res.status(200).json({
        success: true,
        accessToken,
        user: safeUser(user)
    });
};

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid registration data"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!validator.isEmail(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if (
            name.trim().length < 2 ||
            name.trim().length > 100
        ) {
            return res.status(400).json({
                message: "Invalid name"
            });
        }

        if (
            password.length < 10 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                message: "Invalid password length"
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const passwordHash = await hashPassword(password);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            authProvider: "local",
            emailVerified: false,
            emailVerifiedAt: null,
            profileCompleted: false
        });

        const token = await createAccountToken(
            user._id,
            "verify-email",
            30
        );

        const verificationUrl = new URL(
            "/verify-email",
            process.env.FRONTEND_URL
        );

        verificationUrl.searchParams.set("token", token);

        await sendEmail({
            to: user.email,
            subject: "Verify your NOCK account",
            html: verificationTemplate(
                user.name,
                verificationUrl.toString()
            )
        });

        return res.status(201).json({
            success: true,
            message: "Account created. Please verify your email.",
            email: user.email
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Registration failed"
        });
    }
};

// EMAIL LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !validator.isEmail(email)
        ) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+passwordHash");

        if (!user || !user.passwordHash) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const valid = await comparePassword(
            password,
            user.passwordHash
        );

        if (!valid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        return sendLoginResponse(user, res);

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Login failed"
        });
    }
};

// GOOGLE LOGIN
export const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;

        if (
            typeof credential !== "string" ||
            credential.length > 10000
        ) {
            return res.status(400).json({
                message: "Invalid Google credential"
            });
        }

        const googleUser = await verifyGoogleToken(credential);

        let user = await User.findOne({
            $or: [
                { googleId: googleUser.googleId },
                { email: googleUser.email }
            ]
        });

        if (user) {
            if (
                user.googleId &&
                user.googleId !== googleUser.googleId
            ) {
                return res.status(409).json({
                    message: "Google account conflict"
                });
            }

            user.googleId = googleUser.googleId;
            user.emailVerified = true;

            if (!user.profileImage) {
                user.profileImage = googleUser.profileImage;
            }

            if (user.authProvider === "local") {
                user.authProvider = "both";
            }

            await user.save();

        } else {
            user = await User.create({
                name: googleUser.name,
                email: googleUser.email,
                googleId: googleUser.googleId,
                profileImage: googleUser.profileImage,
                authProvider: "google",
                emailVerified: true,
                emailVerifiedAt: new Date(),
                profileCompleted: false
            });
        }

        return sendLoginResponse(user, res);

    } catch (error) {
        console.error("Google login error:", error.message);

        return res.status(401).json({
            message: "Google authentication failed"
        });
    }
};

// RESTORE LOGIN
export const refresh = async (req, res) => {
    try {
        const oldToken = req.cookies[COOKIE_NAME];

        if (!oldToken) {
            return res.status(401).json({
                message: "Session expired"
            });
        }

        const userId = await rotateSession(oldToken, res);

        if (!userId) {
            clearRefreshCookie(res);

            return res.status(401).json({
                message: "Session expired"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            clearRefreshCookie(res);

            return res.status(401).json({
                message: "User not found"
            });
        }

        return res.json({
            success: true,
            accessToken: createAccessToken(user),
            user: safeUser(user)
        });

    } catch (error) {
        console.error("Refresh error:", error);

        clearRefreshCookie(res);

        return res.status(500).json({
            message: "Could not restore session"
        });
    }
};

// CURRENT USER
export const me = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.json({
            user: safeUser(user)
        });

    } catch {
        return res.status(500).json({
            message: "Could not retrieve user"
        });
    }
};

// LOGOUT
export const logout = async (req, res) => {
    try {
        const token = req.cookies[COOKIE_NAME];

        await revokeSession(token);

        clearRefreshCookie(res);

        return res.json({
            success: true,
            message: "Logged out successfully"
        });

    } catch {
        return res.status(500).json({
            message: "Logout failed"
        });
    }
};