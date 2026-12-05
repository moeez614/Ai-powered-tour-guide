import jwt from "jsonwebtoken";
import crypto from "crypto";
import Session from "../models/Session.js";

const REFRESH_DAYS = Number(
    process.env.REFRESH_TOKEN_DAYS || 21
);

const COOKIE_NAME =
    process.env.COOKIE_NAME || "nock_refresh";

const refreshMaxAge = REFRESH_DAYS * 24 * 60 * 60 * 1000;

export const createAccessToken = (user) => {
    return jwt.sign(
        {
            sub: user._id.toString(),
            email: user.email
        },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
            issuer: "nock-api",
            audience: "nock-client"
        }
    );
};

export const createSession = async (userId, res) => {
    const refreshToken = crypto
        .randomBytes(48)
        .toString("hex");

    const tokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");

    const expiresAt = new Date(
        Date.now() + refreshMaxAge
    );

    await Session.create({
        userId,
        tokenHash,
        expiresAt
    });

    res.cookie(COOKIE_NAME, refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: refreshMaxAge,
        path: "/api/v1/auth"
    });

    return refreshToken;
};

export const rotateSession = async (oldToken, res) => {
    if (!oldToken) return null;

    const oldHash = crypto
        .createHash("sha256")
        .update(oldToken)
        .digest("hex");

    // Atomically allow only one request to consume this token
    const session = await Session.findOneAndUpdate(
        {
            tokenHash: oldHash,
            revokedAt: null,
            expiresAt: { $gt: new Date() }
        },
        {
            $set: {
                revokedAt: new Date()
            }
        },
        {
            new: false
        }
    );

    if (!session) return null;

    const newToken = crypto
        .randomBytes(48)
        .toString("hex");

    const newHash = crypto
        .createHash("sha256")
        .update(newToken)
        .digest("hex");

    const expiresAt = new Date(
        Date.now() + refreshMaxAge
    );

    await Session.create({
        userId: session.userId,
        tokenHash: newHash,
        expiresAt
    });

    res.cookie(COOKIE_NAME, newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: refreshMaxAge,
        path: "/api/v1/auth"
    });

    return session.userId;
};

export const revokeSession = async (token) => {
    if (!token) return;

    const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    await Session.updateOne(
        {
            tokenHash,
            revokedAt: null
        },
        {
            $set: { revokedAt: new Date() }
        }
    );
};

export const clearRefreshCookie = (res) => {
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/v1/auth"
    });
};