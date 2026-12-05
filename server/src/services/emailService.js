import nodemailer from "nodemailer";

const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    EMAIL_FROM
} = process.env;

const missing = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "EMAIL_FROM"
].filter(key => !process.env[key]);

if (missing.length) {
    throw new Error(
        `Missing SMTP environment variables: ${missing.join(", ")}`
    );
}

const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === "true",
    auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
    }
});

export const verifyEmailConnection = async () => {
    await transporter.verify();
};

// export const sendEmail = async ({ to, subject, html }) => {
//     return transporter.sendMail({
//         from: EMAIL_FROM,
//         to,
//         subject,
//         html
//     });
// };
export const sendEmail = async ({ to, subject, html }) => {
    try {
        console.log("Sending email to:", to);

        const result = await transporter.sendMail({
            from: EMAIL_FROM,
            to,
            subject,
            html
        });

        console.log("Email sent successfully:", {
            messageId: result.messageId,
            accepted: result.accepted,
            rejected: result.rejected
        });

        return result;

    } catch (error) {
        console.error("EMAIL DELIVERY ERROR:", {
            code: error.code,
            command: error.command,
            response: error.response,
            message: error.message
        });

        throw error;
    }
};

export default transporter;