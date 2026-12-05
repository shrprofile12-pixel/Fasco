import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = process.env.EMAIL_FROM || "onboarding@resend.dev";

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Reset your FASCO password",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2>Password Reset Request</h2>
        <p>Click the button below to reset your password. This link expires in 20 minutes.</p>
        <p>
          <a href="${resetUrl}" style="display:inline-block;padding:10px 18px;background:#111;color:#fff;text-decoration:none;border-radius:6px;">
            Reset Password
          </a>
        </p>
        <p>If you did not request this, you can safely ignore this email.</p>
      </div>
    `,
  });
}

export async function sendLoginOtpEmail(to: string, code: string) {
  await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Your FASCO login verification code",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2>Two-Factor Verification Code</h2>
        <p>Enter this 6-digit code to finish signing in:</p>
        <p style="font-size: 24px; font-weight: bold; letter-spacing: 5px;">${code}</p>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
  });
}