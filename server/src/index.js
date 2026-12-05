import "dotenv/config";
import dotenv from "dotenv";
dotenv.config();
console.log("SMTP CONFIG CHECK:", {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: Boolean(process.env.SMTP_USER),
    pass: Boolean(process.env.SMTP_PASS),
    from: Boolean(process.env.EMAIL_FROM)
});

import connectDB from "./config/db.js";
import app from "./app.js";
import {
    verifyEmailConnection
} from "./services/emailService.js";

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    await connectDB();

    try {
        await verifyEmailConnection();
        console.log("SMTP connection verified");
    } catch (error) {
        console.error(
            "SMTP connection failed:",
            error.message
        );

        process.exit(1);
    }

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`NOCK API running on port ${PORT}`);
    });
};

startServer();