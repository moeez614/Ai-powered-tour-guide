const allowedOrigins = (
    process.env.ALLOWED_ORIGINS ||
    "http://localhost:5173"
)
    .split(",")
    .map(value => value.trim())
    .filter(Boolean);

export const originCheck = (req, res, next) => {
    const origin = req.get("Origin");

    if (!origin || !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            message: "Request origin not allowed"
        });
    }

    next();
};