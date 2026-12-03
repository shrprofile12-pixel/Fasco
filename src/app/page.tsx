import { prisma } from "@/lib/prisma";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import BrandStrip from "@/components/BrandStrip";
import CarouselDown from "@/components/CarouselDown";
import NewArrivals from "@/components/NewArrivals";
import Advertisement from "@/components/Advertisement";
import TrustBadges from "@/components/TrustBadges";
import InstagramStrip from "@/components/InstagramStick";
import NewsLetter from "@/components/NewsLetter";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [dealProducts, allProducts] = await Promise.all([
    prisma.product.findMany({
      where: { isDealOfMonth: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <>
      <Navbar />
      <Hero />
      <BrandStrip />

      <CarouselDown products={dealProducts} />
      <NewArrivals products={allProducts} />
      <Advertisement />
      <TrustBadges />
      <InstagramStrip />
      <NewsLetter />
      <Footer />
    </>
  );
}