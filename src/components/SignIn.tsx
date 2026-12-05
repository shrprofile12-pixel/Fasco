"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Separator } from "@/components/ui/separator";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import Signup from "./Signup";
import ForgotPassword from "./ForgotPassword";
import {
  getAuthErrorMessage,
  SIGN_IN_DEFAULT_VALUES,
  signInSchema,
  type SignInFormValues,
} from "@/utils/authFormUtils";

interface SignInProps {
  onSwitchToSignup?: () => void;
  onSuccess?: (values: SignInFormValues) => void | Promise<void>;
}

const INPUT_CLASS =
  "h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none aria-invalid:border-red-500";

const SignIn = ({ onSwitchToSignup, onSuccess }: SignInProps) => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: SIGN_IN_DEFAULT_VALUES,
  });

  const handleGoogleSignIn = async () => {
    setServerError(null);
    setGoogleLoading(true);
    await signIn("google", { callbackUrl: "/" });
  };

  const onSubmit = async (data: SignInFormValues) => {
    setServerError(null);
    try {
      const res = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (res?.error) {
        setServerError("Invalid email or password.");
        return;
      }

      await onSuccess?.(data);
      router.refresh();
      router.push("/");
    } catch (err) {
      setServerError(getAuthErrorMessage(err));
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm md:min-h-[520px] md:flex-row">
      {/* Left Side: Image Column */}
      <div className="relative h-56 w-full bg-neutral-100 md:h-auto md:w-[38%]">
        <Image
          src="/signup.png"
          alt="Sign in to FASCO account"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Right Side: Wider Form Column */}
      <div className="flex w-full flex-col justify-between px-8 py-7 sm:px-14 md:w-[62%]">
        <div className="mx-auto w-full max-w-lg">
          {/* Header Flex Col Centered: FASCO over Sign In To FASCO */}
          <div className="flex flex-col items-center gap-1 text-center">
            <Link
              href="/"
              className="w-fit font-serif text-3xl tracking-tight text-neutral-800"
            >
              FASCO
            </Link>
            <h1 className="font-serif text-xl font-normal text-neutral-900">
              Sign In To FASCO
            </h1>
          </div>

          {/* Social Buttons */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              disabled={googleLoading || isSubmitting}
              onClick={handleGoogleSignIn}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border-[#5B86E5] bg-white text-xs font-normal text-neutral-700 hover:bg-blue-50/40"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>
                {googleLoading ? "Redirecting..." : "Continue with Google"}
              </span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={googleLoading || isSubmitting}
              onClick={handleGoogleSignIn}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border-[#5B86E5] bg-white text-xs font-normal text-neutral-700 hover:bg-blue-50/40"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5v2.2Z"
                />
              </svg>
              <span>Continue with Gmail</span>
            </Button>
          </div>

          {/* Inline Separator with OR */}
          <div className="my-5 flex items-center gap-3">
            <Separator className="flex-1 bg-neutral-200" />
            <span className="text-xs font-medium tracking-widest text-neutral-400">
              OR
            </span>
            <Separator className="flex-1 bg-neutral-200" />
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-3.5"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="signin-email"
                className="text-xs font-medium text-neutral-700"
              >
                Email Address
              </label>
              <input
                id="signin-email"
                type="email"
                {...register("email")}
                placeholder="michael@ymail.com"
                aria-invalid={Boolean(errors.email)}
                className={INPUT_CLASS}
              />
              {errors.email && (
                <p className="text-[11px] text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="signin-password"
                  className="text-xs font-medium text-neutral-700"
                >
                  Password
                </label>

                <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
                  <DialogTrigger className="cursor-pointer text-xs font-medium text-[#5B86E5] hover:underline">
                    Forgot Password?
                  </DialogTrigger>

                  <DialogContent className="w-[95vw] overflow-hidden border-none bg-transparent p-0 shadow-none sm:max-w-6xl">
                    <DialogTitle className="sr-only">
                      FASCO Forgot Password
                    </DialogTitle>
                    <ForgotPassword
                      onSwitchToSignin={() => setForgotOpen(false)}
                    />
                  </DialogContent>
                </Dialog>
              </div>
              <input
                id="signin-password"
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

            {serverError && (
              <p className="text-xs font-medium text-red-600">{serverError}</p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting || googleLoading}
              className="mt-1 h-10 w-full cursor-pointer rounded-md bg-black text-xs font-normal text-white shadow-md hover:bg-neutral-800 disabled:opacity-60"
            >
              {isSubmitting ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          {/* Switch to Sign Up */}
          <p className="mt-4 text-center text-xs text-neutral-500">
            Don&apos;t have an account?{" "}
            {onSwitchToSignup ? (
              <button
                type="button"
                onClick={onSwitchToSignup}
                className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-neutral-700"
              >
                Sign Up
              </button>
            ) : (
              <Dialog>
                <DialogTrigger className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-neutral-700">
                  Sign Up
                </DialogTrigger>

                <DialogContent className="w-[95vw] overflow-hidden border-none bg-transparent p-0 shadow-none sm:max-w-6xl">
                  <DialogTitle className="sr-only">
                    FASCO Create Account
                  </DialogTitle>
                  <Signup />
                </DialogContent>
              </Dialog>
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

export default SignIn;