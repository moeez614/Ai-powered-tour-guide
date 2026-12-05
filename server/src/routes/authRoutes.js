import express from "express";

import {
    register,
    login,
    googleLogin,
    refresh,
    logout,
    me
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

import {
    loginLimiter,
    googleLimiter,
    registerLimiter,
    refreshLimiter
} from "../middleware/rateLimiter.js";

import { originCheck } from "../middleware/originCheck.js";

const router = express.Router();

router.post(
    "/register",
    originCheck,
    registerLimiter,
    register
);

router.post(
    "/login",
    originCheck,
    loginLimiter,
    login
);

router.post(
    "/google",
    originCheck,
    googleLimiter,
    googleLogin
);

router.post(
    "/refresh",
    originCheck,
    refreshLimiter,
    refresh
);

router.post(
    "/logout",
    originCheck,
    logout
);

router.get(
    "/me",
    authMiddleware,
    me
);

export default router;