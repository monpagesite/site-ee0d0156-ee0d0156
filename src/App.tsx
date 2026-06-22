import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { HoursSection } from './components/HoursSection';
import { DoctorsSection } from './components/DoctorsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  useEffect(() => {
    // Set document direction to RTL for Urdu
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ur';
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <HoursSection />
        <DoctorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
