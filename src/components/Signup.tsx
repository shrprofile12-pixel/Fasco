"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import Signin from "../components/SignIn"; // Apne Signin component ka exact path rakhein

interface SignupProps {
  onSwitchToSignin?: () => void;
}

const Signup = ({ onSwitchToSignin }: SignupProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Add your signup logic here
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white md:h-[450px] md:flex-row">
      {/* Left Side: Image Column */}
      <div className="relative h-52 w-full bg-neutral-100 md:h-full md:w-[38%]">
        <Image
          src="/signup.png"
          alt="Create FASCO account"
          fill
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

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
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
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Michael Smith"
                className="h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none"
              />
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
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="michael@ymail.com"
                className="h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none"
              />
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
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-10 rounded-md border border-neutral-300 px-3.5 text-sm text-neutral-800 placeholder:text-neutral-400 focus:border-black focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            className="mt-1 h-10 w-full rounded-md bg-black text-xs font-normal text-white shadow-md hover:bg-neutral-800"
          >
            Create Account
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