"use server";

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/auth-emails";

const requestResetSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

const performResetSchema = z.object({
  token: z.string().min(10, "Invalid reset token."),
  newPassword: z.string().min(8, "Password must be at least 8 characters."),
});

function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function requestPasswordReset(rawEmail: string) {
  const parsed = requestResetSchema.safeParse({
    email: rawEmail.trim().toLowerCase(),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const { email } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = sha256(rawToken);
    const expiresAt = new Date(Date.now() + 20 * 60 * 1000); // 20 mins

    await prisma.$transaction([
      prisma.passwordResetToken.deleteMany({ where: { email } }),
      prisma.passwordResetToken.create({
        data: { email, tokenHash, expiresAt },
      }),
    ]);

    const baseUrl =
      process.env.AUTH_URL ||
      process.env.NEXTAUTH_URL ||
      "http://localhost:3000";
    const resetUrl = `${baseUrl}/reset-password?token=${rawToken}`;

    await sendPasswordResetEmail(email, resetUrl);
  }

  return {
    ok: true,
    message:
      "If an account with that email exists, a password reset link has been sent.",
  };
}

export async function resetPassword(token: string, newPassword: string) {
  const parsed = performResetSchema.safeParse({ token, newPassword });
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message || "Invalid reset request.",
    };
  }

  const tokenHash = sha256(parsed.data.token);
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return {
      ok: false,
      message: "This password reset link is invalid or has expired.",
    };
  }

  const hashedPassword = await bcrypt.hash(parsed.data.newPassword, 10);
  const now = new Date();

  await prisma.$transaction([
    prisma.user.update({
      where: { email: record.email },
      data: {
        password: hashedPassword,
        passwordChangedAt: now,
      },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: now },
    }),
    prisma.session.deleteMany({
      where: { user: { email: record.email } },
    }),
  ]);

  return {
    ok: true,
    message: "Your password has been reset. Please sign in with your new password.",
  };
}