"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import Signin from "../components/SignIn";
import { registerUser } from "../app/actions/auth";
import {
  getAuthErrorMessage,
  SIGN_UP_DEFAULT_VALUES,
  signUpSchema,
  type SignUpFormValues,
} from "@/utils/authFormUtils";

interface SignupProps {
  onSwitchToSignin?: () => void;
}

const INPUT_CLASS =
  "h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none aria-invalid:border-red-500";

const Signup = ({ onSwitchToSignin }: SignupProps) => {
  const router = useRouter();
  const { update } = useSession();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: SIGN_UP_DEFAULT_VALUES,
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setServerError(null);
    try {
      const result = await registerUser({
        name: data.fullName,
        email: data.email,
        password: data.password,
      });

      if (!result?.ok) {
        setServerError(result?.error ?? "Failed to create account.");
        return;
      }

      await update();
      router.refresh();
      router.push("/");
    } catch (err) {
      setServerError(
        getAuthErrorMessage(err, "Failed to create account. Please try again.")
      );
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white md:min-h-[450px] md:flex-row">
      {/* Left Side: Image Column */}
      <div className="relative h-52 w-full bg-neutral-100 md:h-auto md:w-[38%]">
        <Image
          src="/signup.png"
          alt="Create FASCO account"
          fill
          sizes="(max-width: 768px) 100vw, 38vw"
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Right Side: Wider Form Column */}
      <div className="flex w-full flex-col justify-center px-8 py-6 sm:px-12 md:w-[62%]">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-serif text-2xl tracking-tight text-neutral-800">
            FASCO
          </p>
          <p className="text-xs text-neutral-400">
            Exclusive deals &amp; updates
          </p>
        </div>

        <h1 className="mt-2 font-serif text-2xl font-normal text-neutral-900">
          Create Account
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-4 flex flex-col gap-3.5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="signup-name"
                className="text-xs font-medium text-neutral-700"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                {...register("fullName")}
                placeholder="Michael Smith"
                aria-invalid={Boolean(errors.fullName)}
                className={INPUT_CLASS}
              />
              {errors.fullName && (
                <p className="text-[11px] text-red-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="signup-email"
                className="text-xs font-medium text-neutral-700"
              >
                Email Address
              </label>
              <input
                id="signup-email"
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
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="signup-password"
              className="text-xs font-medium text-neutral-700"
            >
              Password
            </label>
            <input
              id="signup-password"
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
            disabled={isSubmitting}
            className="mt-1 h-10 w-full cursor-pointer rounded-md bg-black text-xs font-normal text-white shadow-md hover:bg-neutral-800 disabled:opacity-60"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-3.5 text-center text-xs text-neutral-500">
          Already have an account?{" "}
          {onSwitchToSignin ? (
            <button
              type="button"
              onClick={onSwitchToSignin}
              className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-neutral-700"
            >
              Sign In
            </button>
          ) : (
            <Dialog>
              <DialogTrigger className="cursor-pointer font-medium text-black underline underline-offset-2 hover:text-neutral-700">
                Sign In
              </DialogTrigger>

              <DialogContent className="w-[95vw] overflow-hidden border-none bg-transparent p-0 shadow-none sm:max-w-6xl">
                <DialogTitle className="sr-only">FASCO Sign In</DialogTitle>
                <Signin />
              </DialogContent>
            </Dialog>
          )}
        </p>
      </div>
    </section>
  );
};

export default Signup;