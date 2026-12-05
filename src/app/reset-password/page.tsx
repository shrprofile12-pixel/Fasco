"use client";

import React, { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { resetPassword } from "@/lib/password-reset";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long."),
    confirmPassword: z.string().min(8, "Please confirm your password."),
  })
  .refine((vals) => vals.password === vals.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const INPUT_CLASS =
  "h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none aria-invalid:border-red-500";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get("token") ?? "";

  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    setStatus(null);

    if (!token) {
      setStatus({
        ok: false,
        message: "Reset token is missing or invalid. Please request a new link.",
      });
      return;
    }

    try {
      const res = await resetPassword(token, data.password);
      setStatus(res);
      if (res?.ok) {
        setTimeout(() => router.push("/"), 1500);
      }
    } catch {
      setStatus({
        ok: false,
        message: "Failed to reset password. Please try again.",
      });
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm md:min-h-[520px] md:flex-row">
        <div className="relative h-56 w-full bg-neutral-100 md:h-auto md:w-[38%]">
          <Image
            src="/signup.png"
            alt="Enter your new FASCO password"
            fill
            className="object-cover object-top"
            priority
          />
        </div>

        <div className="flex w-full flex-col justify-between px-8 py-7 sm:px-14 md:w-[62%]">
          <div className="mx-auto w-full max-w-lg">
            <div className="flex items-baseline justify-between gap-2">
              <Link
                href="/"
                className="font-serif text-3xl tracking-tight text-neutral-800"
              >
                FASCO
              </Link>
              <p className="text-xs text-neutral-400">Set New Password</p>
            </div>

            <h1 className="mt-3 font-serif text-xl font-normal text-neutral-900">
              Enter Your New Password
            </h1>
            <p className="mt-1.5 text-xs text-neutral-500">
              Choose a strong password of at least 8 characters for your FASCO
              account.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-password"
                  className="text-xs font-medium text-neutral-700"
                >
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  {...register("password")}
                  placeholder="••••••••"
                  aria-invalid={Boolean(errors.password)}
                  className={INPUT_CLASS}
                />
                {errors.password && (
                  <p className="text-[11px] text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="confirm-password"
                  className="text-xs font-medium text-neutral-700"
                >
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  {...register("confirmPassword")}
                  placeholder="••••••••"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  className={INPUT_CLASS}
                />
                {errors.confirmPassword && (
                  <p className="text-[11px] text-red-600">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {status && (
                <p
                  className={`text-xs font-medium ${
                    status.ok ? "text-green-700" : "text-red-600"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 h-10 w-full cursor-pointer rounded-md bg-black text-xs font-normal text-white shadow-md hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSubmitting ? "Updating Password..." : "Submit"}
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-neutral-500">
              Remembered your password?{" "}
              <Link
                href="/"
                className="font-medium text-black underline underline-offset-2 hover:text-neutral-700"
              >
                Back to Sign In
              </Link>
            </p>
          </div>

          <div className="mt-4 text-right">
            <Link
              href="/terms"
              className="text-[11px] text-neutral-500 hover:text-black"
            >
              FASCO Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-neutral-500">
          Loading...
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}