"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

const POSTS = [
  { id: 1, src: "/instastick/image (4).png", alt: "Instagram post 1" },
  { id: 2, src: "/instastick/image1.png", alt: "Instagram post 2" },
  { id: 3, src: "/instastick/image2.png", alt: "Instagram post 3" },
  { id: 4, src: "/instastick/image3.png", alt: "Instagram post 4" },
  { id: 5, src: "/instastick/image5 (1).png", alt: "Instagram post 5" },
  { id: 6, src: "/instastick/image5 (2).png", alt: "Instagram post 6" },
  { id: 7, src: "/instastick/Light Blue Corporate Suit Top View.png", alt: "Instagram post 7" },
  { id: 8, src: "/instastick/image (4).png", alt: "Instagram post 8" },
];

export default function InstagramStrip() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-serif text-4xl font-normal text-neutral-800 sm:text-5xl">
          Follow Us On Instagram
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-neutral-400 sm:text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
          duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
          sollicitudin.
        </p>
      </div>

      <div className="mt-10 px-4">
        <Swiper
          modules={[Autoplay, FreeMode]}
          loop
          grabCursor
          speed={800}
          autoplay={{
            delay: 2200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={16}
          slidesPerView={2.2}
          breakpoints={{
            640: { slidesPerView: 3.5 },
            1024: { slidesPerView: 4.5 },
          }}
          className="py-6"
        >
          {POSTS.map((post, index) => (
            <SwiperSlide key={post.id}>
              <div
                className={`relative h-64 w-full overflow-hidden bg-neutral-100 transition-transform duration-300 ${
                  index % 2 === 1 ? "mt-5" : "mb-5"
                }`}
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}