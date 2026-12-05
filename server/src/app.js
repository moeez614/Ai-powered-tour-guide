import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";

const app = express();

app.disable("x-powered-by");

// Nginx is the trusted reverse proxy.
// Restrict access to the application so clients cannot bypass it.
app.set("trust proxy", 1);

app.use(helmet());

const allowedOrigins = (
    process.env.ALLOWED_ORIGINS ||
    "http://localhost:5173"
)
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(
            new Error("Origin not allowed")
        );
    },
    credentials: true,
    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],
    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]
}));

app.use(express.json({
    limit: "20kb"
}));

app.use(cookieParser());

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "nock-api"
    });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/account", accountRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

export default app;