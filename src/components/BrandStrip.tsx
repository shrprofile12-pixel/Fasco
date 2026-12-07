import Image from "next/image";

const logos = [
  { src: "/logo/logo.png", alt: "brand" },
  { src: "/logo/logo (1).png", alt: "Brand 1" },
  { src: "/logo/logo (2).png", alt: "Brand 2" },
  { src: "/logo/logo (3).png", alt: "Brand 3" },
  { src: "/logo/logo (4).png", alt: "Brand 4" },
];

const BrandStrip = () => {
  return (
    <section
      aria-label="Featured brands"
      className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-6 bg-white/40 px-4 py-8 sm:gap-x-12 sm:px-6 lg:justify-between lg:gap-x-16 lg:px-8"
    >
      {logos.map((logo) => (
        <Image
          key={logo.src}
          src={logo.src}
          width={120}
          height={40}
          alt={logo.alt}
          className="h-5 w-auto object-contain opacity-85 transition hover:opacity-100 sm:h-6"
        />
      ))}
    </section>
  );
};

export default BrandStrip;