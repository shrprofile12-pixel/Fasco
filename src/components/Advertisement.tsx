"use client";

import React, { useState } from "react";
import Image from "next/image";
import peakyblinder from "../../public/image (3).png";
import { Button } from "./ui/button";

const SIZES = ["S", "M", "L", "XL"] as const;

const Advertisement = () => {
  const [selectedSize, setSelectedSize] = useState<string>("M");

  return (
    <section className="relative w-full overflow-hidden bg-[#F4F4F4]">
      {/* Right Grey Background With Slanted Left Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden bg-[#D9D9D9] lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-[46%]"
        style={{
          clipPath: "polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* Shorter Curved Line Stopping Around Foot Level */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 right-[37.72%] hidden h-full w-[8.28%] lg:block"
      >
        <path
          d="M 100 0 Q 54 42 18 82"
          fill="none"
          stroke="#262626"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative z-10 mx-auto grid min-h-[520px] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Image */}
        <div className="flex min-h-[420px] items-center justify-center px-6 py-8 lg:col-span-7 lg:py-6">
          <div className="relative h-[440px] w-full max-w-[580px]">
            <Image
              src={peakyblinder}
              alt="Peaky Blinders outfit"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="flex flex-col justify-center bg-[#D9D9D9] px-8 py-12 sm:px-14 lg:col-span-5 lg:bg-transparent lg:pl-16">
          <p className="text-xs font-normal text-neutral-500">
            Women Collection
          </p>

          <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-neutral-800 sm:text-[42px]">
            Peaky Blinders
          </h2>

          <div className="mt-5">
            <span className="border-b border-neutral-400 pb-0.5 text-[11px] font-medium tracking-wider text-neutral-500 uppercase">
              Description
            </span>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-neutral-500">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque
              duis ultrices sollicitudin. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis.
            </p>
          </div>

          {/* Size Selector */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-xs text-neutral-600">Size:</span>
            <div className="flex items-center gap-2">
              {SIZES.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md px-3.5 py-1 text-xs font-medium transition ${
                      isSelected
                        ? "bg-black text-white shadow-sm"
                        : "bg-white/70 text-neutral-700 hover:bg-white"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price */}
          <p className="mt-6 text-2xl font-medium text-neutral-800">
            $100<span className="text-sm font-normal">.00</span>
          </p>

          {/* Buy Now Button */}
          <div className="mt-6">
            <Button
              type="button"
              className="h-11 rounded-md bg-black px-9 text-xs font-normal text-white shadow-md hover:bg-neutral-800"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advertisement;