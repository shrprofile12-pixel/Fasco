"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "./ui/button";
import { requestPasswordReset } from "../lib/password-reset";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

interface ForgotPasswordProps {
  onSwitchToSignin?: () => void;
}

const INPUT_CLASS =
  "h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none aria-invalid:border-red-500";

const ForgotPassword = ({ onSwitchToSignin }: ForgotPasswordProps) => {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setStatus(null);
    try {
      const res = await requestPasswordReset(data.email);
      setStatus(res);
    } catch {
      setStatus({
        ok: false,
        message: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm md:min-h-[520px] md:flex-row">
      {/* Left Side: Image Column */}
      <div className="relative h-56 w-full bg-neutral-100 md:h-auto md:w-[38%]">
        <Image
          src="/signup.png"
          alt="Reset your FASCO password"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Right Side: Wider Form Column */}
      <div className="flex w-full flex-col justify-between px-8 py-7 sm:px-14 md:w-[62%]">
        <div className="mx-auto w-full max-w-lg">
          {/* Header */}
          <div className="flex items-baseline justify-between gap-2">
            <Link
              href="/"
              className="font-serif text-3xl tracking-tight text-neutral-800"
            >
              FASCO
            </Link>
            <p className="text-xs text-neutral-400">Account Recovery</p>
          </div>

          <h1 className="mt-3 font-serif text-xl font-normal text-neutral-900">
            Forget Password
          </h1>
          <p className="mt-1.5 text-xs text-neutral-500">
            Enter the email address associated with your FASCO account and
            we&apos;ll send you a link to reset your password.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-6 flex flex-col gap-3.5"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="forgot-email"
                className="text-xs font-medium text-neutral-700"
              >
                Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                {...register("email")}
                placeholder="michael@ymail.com"
                aria-invalid={Boolean(errors.email)}
                className={INPUT_CLASS}
              />
              {errors.email && (
                <p className="text-[11px] text-red-600">
                  {errors.email.message}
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
              {isSubmitting ? "Sending Link..." : "Send Confirmation Link"}
            </Button>
          </form>

          {/* Back to Sign In */}
          <p className="mt-5 text-center text-xs text-neutral-500">
            Remembered your password?{" "}
            {onSwitchToSignin ? (
              <button
                type="button"
                onClick={onSwitchToSignin}
                className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-neutral-700"
              >
                Login
              </button>
            ) : (
              <Link
                href="/"
                className="font-medium text-black underline underline-offset-2 hover:text-neutral-700"
              >
                Back to Home
              </Link>
            )}
          </p>
        </div>

        {/* Bottom Right Footer Note */}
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
  );
};

export default ForgotPassword;