"use server";

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendLoginOtpEmail } from "@/lib/auth-emails";

const MAX_OTP_ATTEMPTS = 5;

const startLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const verifyOtpSchema = z.object({
  email: z.string().email(),
  code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code."),
});

function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function getOtpProofSecret() {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("Missing AUTH_SECRET / NEXTAUTH_SECRET");
  return secret;
}

export function createOtpProof(email: string) {
  const exp = Date.now() + 2 * 60 * 1000; // valid 2 minutes for final signIn
  const payload = Buffer.from(
    JSON.stringify({ email: email.toLowerCase(), exp })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getOtpProofSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyOtpProof(proof: string, email: string) {
  const parts = proof.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getOtpProofSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return (
      parsed.email === email.trim().toLowerCase() &&
      typeof parsed.exp === "number" &&
      Date.now() < parsed.exp
    );
  } catch {
    return false;
  }
}

export async function initiateCredentialsLogin(rawEmail: string, rawPassword: string) {
  const parsed = startLoginSchema.safeParse({
    email: rawEmail.trim().toLowerCase(),
    password: rawPassword,
  });

  if (!parsed.success) {
    return { ok: false, message: "Invalid email or password." };
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.password) {
    return { ok: false, message: "Invalid email or password." };
  }

  const passwordValid = await bcrypt.compare(password, user.password);
  if (!passwordValid) {
    return { ok: false, message: "Invalid email or password." };
  }

  if (!user.twoFactorEnabled) {
    return { ok: true, requiresOtp: false, email };
  }

  const code = crypto.randomInt(100000, 999999).toString();
  const codeHash = sha256(code);
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

  await prisma.$transaction([
    prisma.emailOtpToken.deleteMany({ where: { email } }),
    prisma.emailOtpToken.create({
      data: { email, codeHash, expiresAt, attempts: 0 },
    }),
  ]);

  await sendLoginOtpEmail(email, code);

  return {
    ok: true,
    requiresOtp: true,
    email,
    message: "A 6-digit verification code has been sent to your email.",
  };
}

export async function verifyLoginOtp(rawEmail: string, rawCode: string) {
  const parsed = verifyOtpSchema.safeParse({
    email: rawEmail.trim().toLowerCase(),
    code: rawCode.trim(),
  });

  if (!parsed.success) {
    return { ok: false, message: "Please enter a valid 6-digit code." };
  }

  const { email, code } = parsed.data;
  const record = await prisma.emailOtpToken.findFirst({
    where: { email, usedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!record) {
    return { ok: false, message: "No active code found. Please request a new one." };
  }

  if (record.expiresAt < new Date()) {
    return { ok: false, message: "This code has expired. Please request a new one." };
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    return {
      ok: false,
      message: "Too many failed attempts. Please request a new code.",
    };
  }

  const isMatch = sha256(code) === record.codeHash;
  if (!isMatch) {
    await prisma.emailOtpToken.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return { ok: false, message: "Incorrect verification code." };
  }

  await prisma.emailOtpToken.update({
    where: { id: record.id },
    data: { usedAt: new Date() },
  });

  return {
    ok: true,
    otpProof: createOtpProof(email),
  };
}