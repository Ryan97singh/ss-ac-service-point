import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import ServiceAreas from "@/components/ServiceAreas";
import FAQ from "@/components/FAQ";
import CTAStrip from "@/components/CTAStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <HowItWorks />
      <Reviews />
      <ServiceAreas />
      <FAQ />
      <CTAStrip />
    </>
  );
}
