import Image from "next/image";

const logos = [
  {src:"/logo/logo.png", alt:"brand"},
  { src: "/logo/logo (1).png", alt: "Brand 1" },
  { src: "/logo/logo (2).png", alt: "Brand 2" },
  { src: "/logo/logo (3).png", alt: "Brand 3" },
  { src: "/logo/logo (4).png", alt: "Brand 4" },
];

const BrandStrip = () => {
  return (
    <section className="flex items-center justify-center gap-18 pb-8 bg-white/40  pt-8">
      {logos.map((logo) => (
        <Image
          key={logo.src}
          src={logo.src}
          width={120}
          height={40}
          alt={logo.alt}
          className="h-6 w-auto object-contain"
        />
      ))}
    </section>
  );
};

export default BrandStrip;