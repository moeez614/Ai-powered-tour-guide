import crypto from "crypto";
import AuthToken from "../models/AuthToken.js";

export const createAccountToken = async (
    userId,
    purpose,
    expiresInMinutes
) => {
    const rawToken = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");

    await AuthToken.create({
        userId,
        tokenHash,
        purpose,
        expiresAt: new Date(
            Date.now() + expiresInMinutes * 60 * 1000
        )
    });

    return rawToken;
};

export const consumeAccountToken = async (
    rawToken,
    purpose
) => {
    if (
        typeof rawToken !== "string" ||
        !/^[a-f0-9]{64}$/i.test(rawToken)
    ) {
        return null;
    }

    const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");

    // Atomic single-use consumption
    const token = await AuthToken.findOneAndUpdate(
        {
            tokenHash,
            purpose,
            usedAt: null,
            expiresAt: { $gt: new Date() }
        },
        {
            $set: {
                usedAt: new Date()
            }
        },
        {
            new: true
        }
    );

    return token;
};