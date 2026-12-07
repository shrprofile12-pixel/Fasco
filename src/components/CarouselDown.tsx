"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@prisma/client";
import Countdown from "./CountDown";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface CarouselDownProps {
  products?: Product[];
}

const CarouselDown = ({ products = [] }: CarouselDownProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const safeProducts = Array.isArray(products) ? products : [];

  const slides = safeProducts.map((product, index) => {
    const hasDiscount =
      product.salePrice !== null &&
      product.salePrice !== undefined &&
      product.salePrice < product.price;

    const discountLabel = hasDiscount
      ? `${Math.round(((product.price - product.salePrice!) / product.price) * 100)}% OFF`
      : `$${product.price.toFixed(0)}`;

    return {
      id: String(index + 1).padStart(2, "0"),
      productId: product.id,
      slug: product.slug,
      tag: product.title,
      discount: discountLabel,
      image: product.imageUrl || "",
      alt: product.title,
    };
  });

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const activeSlide = slides[current] ?? slides[0];

  return (
    <section className="w-full bg-[#FAFAFA] py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 lg:flex-row lg:items-center">
        {/* Left Content Column */}
        <div className="w-full p-8 lg:w-[50%]">
          <h2 className="font-serif text-6xl font-normal tracking-tight text-neutral-800 sm:text-5xl">
            Deals Of The Month
          </h2>

          <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
            duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
            sollicitudin.
          </p>

          <Button
            nativeButton={false}
            className="mt-6 rounded-md bg-black px-8 py-5 text-xl font-medium text-white shadow-md hover:bg-neutral-800"
            render={
              <Link
                href={
                  activeSlide
                    ? `/products/${activeSlide.slug}`
                    : "/products?category=Deals"
                }
              >
                Buy Now
              </Link>
            }
          />

          <div className="mt-8">
            <h3 className="text-xl font-bold text-neutral-700">
              Hurry, Before It’s Too Late!
            </h3>

            <div className="mt-4">
              <Countdown />
            </div>
          </div>
        </div>

        {/* Right Carousel Column */}
        <div className="w-full lg:w-[60%]">
          {slides.length === 0 ? (
            <div className="flex h-[380px] flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center">
              <p className="text-lg font-medium text-neutral-800">
                No active Deals of the Month yet
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Admin panel mein kisi product par &ldquo;Deal of the Month&rdquo; enable karein.
              </p>
            </div>
          ) : (
            <Carousel
              setApi={setApi}
              opts={{
                align: "start",
                loop: slides.length > 1,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {slides.map((slide, index) => {
                  const isActive = index === current;

                  return (
                    <CarouselItem
                      key={slide.productId}
                      className="basis-full pl-4 sm:basis-1/2"
                    >
                      <Link
                        href={`/products/${slide.slug}`}
                        className={`relative block overflow-hidden bg-neutral-200 transition-all duration-300 ${
                          isActive ? "h-[430px]" : "h-[350px] sm:mt-10"
                        }`}
                      >
                        {slide.image ? (
                          <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            unoptimized={slide.image.startsWith("http")}
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-sm text-neutral-500">
                            No Image
                          </div>
                        )}

                        {isActive && (
                          <div className="absolute bottom-6 left-6 bg-white/95 px-5 py-4 shadow-sm">
                            <p className="text-xs text-neutral-500">
                              {slide.id} — {slide.tag}
                            </p>
                            <p className="mt-1 text-2xl font-medium text-neutral-800">
                              {slide.discount}
                            </p>
                          </div>
                        )}
                      </Link>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>

              {/* Pagination Dots */}
              <div className="mt-6 flex items-center justify-center gap-2.5 sm:justify-start sm:pl-[20%]">
                {slides.map((slide, index) => (
                  <button
                    key={slide.productId}
                    type="button"
                    onClick={() => api?.scrollTo(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      index === current
                        ? "scale-110 bg-black ring-2 ring-black ring-offset-2"
                        : "bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>
            </Carousel>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarouselDown;