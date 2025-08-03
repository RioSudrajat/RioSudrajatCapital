import HeroSection from "@/components/hero";
import Features from "@/components/features";
import Testimonials from "@/components/testimoni";
import CallToActionSection from "@/components/CallToAction";
import Services from "@/components/services";
export default function Page() {
  return (
    <div className="mt bg-[#0a0a0a] text-white overflow-x-hidden">
      <HeroSection />
      <Testimonials />
      <Features />
      <Services />
      <CallToActionSection />
    </div>
  );
}
