import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThreeBackground from './ThreeBackground';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 md:pt-40 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-luxury-black" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue mb-8"
            >
              <Sparkles className="w-4 h-4 text-electric-blue" />
              <span className="text-xs font-bold tracking-widest uppercase text-electric-blue-glow">
                Professional Steam Cleaning Technology
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-8xl font-bold leading-[0.9] mb-8 mt-4 md:mt-0"
            >
              PREMIUM <span className="text-gradient-gold">MOBILE</span><br />
              CARWASH
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/60 mb-12 max-w-xl leading-relaxed"
            >
              Professional detailing at your door. Interior and exterior detailing with professional steam cleaning. We bring the shine directly to you.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                onClick={() => window.location.hash = '#packages'}
                className="bg-gold hover:bg-gold-light text-luxury-black font-bold text-lg rounded-full px-10 py-8 glow-gold border-none group w-fit"
              >
                BOOK NOW
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center items-center lg:justify-center lg:-ml-12 relative"
          >
            {/* Soft Shining Aura */}
            <motion.div 
              animate={{ 
                opacity: [0.4, 0.8, 0.4],
                scale: [0.85, 1.1, 0.85],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute w-[70%] h-[70%] bg-gradient-to-tr from-gold/20 via-electric-blue/20 to-gold/20 blur-[80px] rounded-full -z-10"
            />
            
            <motion.img 
              src="/mobiel.png" 
              alt="Diamond Mobile Carwash Logo" 
              animate={{ 
                scale: [1, 1.03, 1],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-full max-w-[600px] object-contain drop-shadow-[0_0_25px_rgba(255,215,0,0.15)] relative z-10"
            />
          </motion.div>
        </div>
      </div>
      
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-luxury-black to-transparent" />
      
      {/* Floating element */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute right-[10%] top-[30%] hidden lg:block"
      >
        <div className="glass-gold p-8 rounded-2xl glow-gold max-w-[200px]">
          <div className="text-gold font-bold text-4xl mb-1">100%</div>
          <div className="text-white/60 text-sm uppercase tracking-widest font-bold">Satisfaction Guaranteed</div>
        </div>
      </motion.div>
    </section>
  );
}
