import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import BrandStrip from "@/components/BrandStrip";
import Countdown from "@/components/CountDown"; // Check file casing matches your file name
import CarouselCards from "@/components/kokonutui/carousel-cards";
import CarouselDown from "@/components/CarouselDown";
import NewArrivals from "@/components/NewArrivals";
import Advertisement from "@/components/Advertisement";
import TrustBadges from "@/components/TrustBadges";
import InstagramStrip from "@/components/InstagramStick";
import NewsLetter from "@/components/NewsLetter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandStrip />
      
      <CarouselDown/>
      <NewArrivals/>
      <Advertisement/>
      <TrustBadges/>
      <InstagramStrip/>
      <NewsLetter/>
      <Footer/>
    </>
  );
}