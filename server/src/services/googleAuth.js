import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

export const verifyGoogleToken = async (credential) => {
    const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.email_verified || !payload.email) {
        throw new Error("Google email is not verified");
    }

    return {
        googleId: payload.sub,
        name: payload.name || "NOCK User",
        email: payload.email.toLowerCase(),
        profileImage: payload.picture || "",
        emailVerified: true
    };
};