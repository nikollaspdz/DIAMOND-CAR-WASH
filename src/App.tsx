import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import Extras from './components/Extras';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundLogo from './components/BackgroundLogo';
import BookingFlow from './components/BookingFlow';

interface Package {
  name: string;
  price: string;
  description: string;
  features: string[];
  color: string;
}

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handleSelectPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    // Smooth scroll to top or to the booking section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedPackage(null);
  };

  return (
    <div className="min-h-screen bg-luxury-black text-white selection:bg-electric-blue selection:text-white">
      <BackgroundLogo />
      <Navbar onHome={handleBack} />
      <main>
        {!selectedPackage ? (
          <>
            <Hero />
            <Packages onSelect={handleSelectPackage} />
            <Extras />
            <Experience />
            <Reviews />
            <Contact />
          </>
        ) : (
          <BookingFlow selectedPackage={selectedPackage} onBack={handleBack} />
        )}
      </main>
      <Footer />
    </div>
  );
}
