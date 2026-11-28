"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Countdown from "./CountDown";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface DealSlide {
  id: string;
  tag: string;
  discount: string;
  image: string;
  alt: string;
}

const slides: DealSlide[] = [
  {
    id: "01",
    tag: "Spring Sale",
    discount: "30% OFF",
    image: "/carousel/image.png", // Replace with your image path in /public
    alt: "Spring Sale Outfit 1",
  },
  {
    id: "02",
    tag: "Summer Collection",
    discount: "25% OFF",
    image: "/carousel/image (1).png", // Replace with your image path in /public
    alt: "Summer Collection Outfit 2",
  },
  {
    id: "03",
    tag: "Weekend Offer",
    discount: "40% OFF",
    image: "/carousel/image (2).png", // Replace with your image path in /public
    alt: "Weekend Offer Outfit 3",
  },
  {
    id: "04",
    tag: "Flash Deal",
    discount: "20% OFF",
    image: "/image 227.png", // Replace with your image path in /public
    alt: "Flash Deal Outfit 4",
  },
];

const CarouselDown = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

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

  return (
    <section className="w-full bg-[#FAFAFA] py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 lg:flex-row lg:items-center">
        {/* Left Content Column */}
        <div className="w-full lg:w-[50%] p-8">
          <h2 className="font-serif text-6xl font-normal tracking-tight text-neutral-800 sm:text-5xl">
            Deals Of The Month
          </h2>

          <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
            duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
            sollicitudin.
          </p>

          <Button className="mt-6 rounded-md bg-black px-8 py-5 text-xl font-medium text-white shadow-md hover:bg-neutral-800">
            Buy Now
          </Button>

          <div className="mt-8">
            <h3 className="text-xl  font-bold text-neutral-700">
              Hurry, Before It’s Too Late!
            </h3>

            <div className="mt-4">
              <Countdown />
            </div>
          </div>
        </div>

        {/* Right Carousel Column */}
        <div className="w-full lg:w-[60%]">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            {/* Prev / Next Buttons positioned cleanly above or alongside */}
            <div className="mb-4 flex items-center gap-2.5">
              {/* <CarouselPrevious className="static h-9 w-9 translate-y-0 border-neutral-200 bg-white text-neutral-700 shadow-xs hover:bg-neutral-100" />
              <CarouselNext className="static h-9 w-9 translate-y-0 border-neutral-200 bg-white text-neutral-700 shadow-xs hover:bg-neutral-100" /> */}
            </div>

            <CarouselContent className="-ml-4">
              {slides.map((slide, index) => {
                const isActive = index === current;

                return (
                  <CarouselItem
                    key={slide.id}
                    className="basis-full pl-4 sm:basis-1/2"
                  >
                    <div
                      className={`relative overflow-hidden bg-neutral-200 transition-all duration-300 ${
                        isActive ? "h-[430px]" : "h-[350px] sm:mt-10"
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        className="object-cover"
                      />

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
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            {/* Pagination Dots */}
            <div className="mt-6 flex items-center justify-center gap-2.5 sm:justify-start sm:pl-[20%]">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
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
        </div>
      </div>
    </section>
  );
};

export default CarouselDown;