import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  DynamicBackToTop,
  DynamicBelowFoldSections,
} from "@/components/layout/DynamicPortfolioSections";
import { PageTransition } from "@/components/ui/MotionPrimitives";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <PageTransition>
          <HeroSection />
          <AboutSection />
          <DynamicBelowFoldSections />
        </PageTransition>
      </main>

      <Footer />
      <DynamicBackToTop />
    </>
  );
}
