import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";

const NewsLetter = () => {
  return (
    <section className="w-full overflow-hidden bg-white py-16">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-10 px-6 lg:flex-row">
        {/* Left Model Image */}
        <div className="hidden lg:flex lg:w-[28%] left-18  lg:justify-center">
          <Image
            src="/newsletter/image 2.png"
            alt="Newsletter left model"
            width={280}
            height={440}
            className="h-[430px] w-auto object-cover l-22 "
          />
        </div>

        {/* Center Newsletter Design */}
        <div className="w-full max-w-xl px-2 py-8 text-center lg:w-[52%]">
          <h2 className="font-serif text-3xl font-normal tracking-tight text-neutral-800 sm:text-4xl">
            Subscribe To Our Newsletter
          </h2>

          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-neutral-400 sm:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
            duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
            sollicitudin.
          </p>

          <div className="mx-auto mt-7 flex max-w-lg flex-col items-center gap-5">
            <input
              type="email"
              placeholder="michael@ymail.com"
              aria-label="Email address"
              className="h-12 w-full rounded-sm bg-white px-5 text-sm text-neutral-700 shadow-[0_12px_35px_rgba(0,0,0,0.06)] placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-300"
            />

            <Button
              type="button"
              className="h-11 rounded-md bg-black px-8 text-xs font-normal text-white shadow-md hover:bg-neutral-800"
            >
              Subscribe Now
            </Button>
          </div>
        </div>

        {/* Right Model Image */}
        <div className="hidden lg:flex lg:w-[24%] lg:justify-center">
          <Image
            src="/newsletter/image 3.png"
            alt="Newsletter right model"
            width={355}
            height={740}
            className="h-[430px] w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;