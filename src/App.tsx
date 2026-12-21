import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MotionLandscapeSection } from './components/MotionLandscapeSection';
import { CurriculumSection } from './components/CurriculumSection';
import { ProjectsDemoSection } from './components/ProjectsDemoSection';
import { OfferSection } from './components/OfferSection';
import { PricingAndEnrolSection } from './components/PricingAndEnrolSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07050F] text-[#F5F3FF]">
      <Navbar />
      <main>
        <HeroSection />
        <MotionLandscapeSection />
        <CurriculumSection />
        <ProjectsDemoSection />
        <OfferSection />
        <PricingAndEnrolSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
