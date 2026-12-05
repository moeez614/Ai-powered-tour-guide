import express from "express";

import {
    verifyEmail,
    resendVerification,
    forgotPassword,
    resetPassword,
    completeProfile
} from "../controllers/accountController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { originCheck } from "../middleware/originCheck.js";
import {
    authLimiter,
    resendVerificationLimiter,
    passwordResetLimiter
} from "../middleware/rateLimiter.js";

const router = express.Router();

router.post(
    "/verify-email",
    originCheck,
    authLimiter,
    verifyEmail
);

router.post(
    "/resend-verification",
    resendVerificationLimiter,
    resendVerification
);

router.post(
    "/forgot-password",
    originCheck,
    passwordResetLimiter,
    forgotPassword
);

router.post(
    "/reset-password",
    originCheck,
    passwordResetLimiter,
    resetPassword
);

router.put(
    "/complete-profile",
    originCheck,
    authMiddleware,
    completeProfile
);

export default router;