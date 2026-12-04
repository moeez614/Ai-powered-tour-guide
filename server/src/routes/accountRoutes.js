import express from "express";

import {
    verifyEmail,
    resendVerification,
    forgotPassword,
    resetPassword,
    completeProfile
} from "../controllers/accountController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimiter.js";
import { originCheck } from "../middleware/originCheck.js";

const router = express.Router();

router.post(
    "/verify-email",
    originCheck,
    authLimiter,
    verifyEmail
);

router.post(
    "/resend-verification",
    originCheck,
    authLimiter,
    resendVerification
);

router.post(
    "/forgot-password",
    originCheck,
    authLimiter,
    forgotPassword
);

router.post(
    "/reset-password",
    originCheck,
    authLimiter,
    resetPassword
);

router.put(
    "/complete-profile",
    originCheck,
    authMiddleware,
    completeProfile
);

export default router;