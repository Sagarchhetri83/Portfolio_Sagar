import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedWork from "@/components/FeaturedWork";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import PageLoader from "@/components/PageLoader";

export default function Home() {
  return (
    <>
      <PageLoader />
      <main className="relative min-h-screen bg-white text-black selection:bg-black selection:text-white">
        <HeroSection />
        <AboutSection />
        <FeaturedWork />
        <ExperienceSection />
        <ContactSection />
      </main>
    </>
  );
}
