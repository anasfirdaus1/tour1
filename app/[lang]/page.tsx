import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import PackagesPreview from "@/components/home/PackagesPreview";
import MomentsGallery from "@/components/home/MomentsGallery";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustSection />
      <MomentsGallery />
      <PackagesPreview />
      <TestimonialsCarousel />
      <CTASection />
    </div>
  );
}
