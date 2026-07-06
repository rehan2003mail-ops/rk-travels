import WhyChooseUs from "@/components/WhyChooseUs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedPackages from "@/components/FeaturedPackages";
import PremiumPackages from "@/components/PremiumPackages";
import WhatsAppButton from "@/components/WhatsAppButton";
import CustomerReviews from "@/components/CustomerReviews";
import FleetSection from "@/components/FleetSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FleetSection />
      <FeaturedPackages />
      <PremiumPackages />
      <WhyChooseUs />
      <WhatsAppButton />
      <CustomerReviews />
    </main>
  );
}