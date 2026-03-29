import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Diamond, Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  onHome?: () => void;
}

export default function Navbar({ onHome }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Packages', href: '#packages' },
    { name: 'Extras', href: '#extras' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-4 glass border-b border-white/10' : 'py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={(e) => {
            if (onHome) onHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img 
            src="https://i.imgur.com/OLH58MJ.png" 
            alt="Diamond Mobile Carwash Logo" 
            className={`transition-all duration-500 object-contain ${isScrolled ? 'h-20 sm:h-24 md:h-28 lg:h-32' : 'h-28 sm:h-32 md:h-40 lg:h-48'} w-auto`}
            referrerPolicy="no-referrer"
          />
          <span className={`font-display font-bold tracking-tighter transition-all duration-500 ${isScrolled ? 'text-2xl md:text-3xl' : 'text-3xl sm:text-4xl lg:text-5xl'}`}>
            DIAMOND<span className="text-gold flex md:inline">MOBILE</span>
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (onHome) {
                  onHome();
                  // Small delay to allow state to update before scrolling if needed
                  // but hash links usually work fine if the element appears
                }
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-gold transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button 
              onClick={() => {
                if (onHome) onHome();
                window.location.hash = '#packages';
              }}
              className="bg-gold hover:bg-gold-light text-luxury-black font-bold rounded-full px-6 glow-gold border-none"
            >
              BOOK NOW
            </Button>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onHome) onHome();
                  }}
                  className="text-lg font-medium text-white/70 hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onHome) onHome();
                  window.location.hash = '#packages';
                }}
                className="bg-gold hover:bg-gold-light text-luxury-black font-bold rounded-full w-full py-6 glow-gold border-none"
              >
                BOOK NOW
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
