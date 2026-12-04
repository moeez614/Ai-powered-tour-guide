const baseTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
</head>
<body style="
    margin:0;
    padding:30px;
    background:#f4f7fb;
    font-family:Arial,sans-serif;
">
    <div style="
        max-width:550px;
        margin:auto;
        background:#ffffff;
        padding:35px;
        border-radius:12px;
    ">
        <h1 style="color:#1b2f51;">NOCK</h1>

        ${content}

        <hr style="border:0;border-top:1px solid #eee;margin:30px 0;">

        <p style="color:#777;font-size:12px;">
            This is an automated security email from NOCK.
        </p>
    </div>
</body>
</html>
`;

export const verificationTemplate = (name, url) =>
    baseTemplate(`
        <h2>Verify your email</h2>

        <p>Hello ${escapeHtml(name)},</p>

        <p>
            Please verify your email address to activate
            your NOCK account.
        </p>

        <a href="${url}" style="
            display:inline-block;
            padding:13px 24px;
            background:#1b2f51;
            color:white;
            text-decoration:none;
            border-radius:6px;
        ">
            Verify Email
        </a>

        <p>This link expires in 30 minutes.</p>
    `);

export const passwordResetTemplate = (name, url) =>
    baseTemplate(`
        <h2>Reset your password</h2>

        <p>Hello ${escapeHtml(name)},</p>

        <p>
            We received a request to reset your NOCK password.
        </p>

        <a href="${url}" style="
            display:inline-block;
            padding:13px 24px;
            background:#1b2f51;
            color:white;
            text-decoration:none;
            border-radius:6px;
        ">
            Reset Password
        </a>

        <p>This link expires in 15 minutes.</p>

        <p>If you didn't request this, you can ignore this email.</p>
    `);

function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}