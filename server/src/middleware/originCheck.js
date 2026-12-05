const allowedOrigins = (
    process.env.FRONTEND_URL || "http://localhost:5173"
).split(",").map(value => value.trim());

export const originCheck = (req, res, next) => {
    const origin = req.get("Origin");

    if (!origin || !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            message: "Request origin not allowed"
        });
    }

    next();
};