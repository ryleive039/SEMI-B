import { Router } from "express";
import { AuthController } from "@/controllers/auth.controller";
import { validateSchema } from "@/middlewares/validate-schema";
import { signupSchema, loginSchema, verifyEmailSchema, resendVerificationSchema, refreshTokenSchema } from "@/schema/auth";

// Initialize
const router = Router();
const authController = new AuthController();

// Authentication Routes
router.post("/signup", validateSchema(signupSchema), authController.signup);
router.post("/login", validateSchema(loginSchema), authController.login);
router.get("/verify-email", validateSchema(verifyEmailSchema), authController.verifyEmail);
router.post("/resend-verification", validateSchema(resendVerificationSchema), authController.resendEmailVerification);
router.post("/refresh-token", validateSchema(refreshTokenSchema), authController.refresh);
router.post("/logout", authController.logout);

export default router;