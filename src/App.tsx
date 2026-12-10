import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SoundDemoSection } from './components/SoundDemoSection';
import { PricingSection } from './components/PricingSection';
import { ApplySection } from './components/ApplySection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedInterest, setSelectedInterest] = useState<string>('Music Production (FL Studio)');

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink font-body">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <CoursesSection onSelectTrackForApplication={setSelectedInterest} />
        <HowItWorksSection />
        <SoundDemoSection />
        <PricingSection onSelectPlanForApplication={setSelectedInterest} />
        <ApplySection preselectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
