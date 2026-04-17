import ComplaintSection from "@/components/Complain";
import Footer from "@/components/Footer";
import HeroSection from "@/components/Hero";
import LocationSection from "@/components/Location";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/Services";
import TestimonialSection from "@/components/Testimonial";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <TestimonialSection />
      <LocationSection />
      <ComplaintSection />
      <Footer />
    </>
  );
}
