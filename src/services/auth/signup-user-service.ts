import crypto from "crypto";
import { UserRepository } from "@/repositories/user.repository";
import { TokenRepository } from "@/repositories/token.repository";
import { hashPassword } from "@/utils/password";
import { renderTemplate } from "@/utils/template";
import { sendEmail } from "@/services/mail/mailer";

export async function SignupUserService(email: string, password: string) {
  const userRepository = new UserRepository();
  const tokenRepository = new TokenRepository();

  // Account Creation Logic
  try {
    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // expires after 24hrs

    // Check if email is existing
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      return { code: 409, status: "error", message: "Email already registered" };
    }

    // Insert User Account
    const created = await userRepository.create({ email, password: hashPassword(password) });

    // Insert Email Verification Token
    await tokenRepository.createEmailVerificationToken({ userId: created.id, token, expiresAt });
    
    const emailVerificationURL = `${process.env.BACKEND_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`; 

    // Format Email HTML
    const html = renderTemplate("verify-email.html", {
      name: email,
      emailVerificationURL,
      expiresAt: expiresAt.toUTCString(),
    });

    // Send Email Verification
    await sendEmail({
      to: created.email ?? email,
      subject: "Verify your email address",
      html,
    });

    // Success message
    return {
      code: 200,
      status: "success",
      message: "Created account successfully! Please verify your email.",
      data: { user: { id: created.id, email: created.email, isVerified: created.isVerified } },
    };

  } catch (error) {
    console.error("SignupUserService error", error);
    return { code: 500, status: "error", message: "Unable to create account" };
  }
}