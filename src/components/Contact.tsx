import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  // Generate subtle random particles for background effect
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * 10,
  }));

  return (
    <section id="contact" className="py-32 bg-luxury-black relative overflow-hidden flex flex-col justify-center items-center text-center min-h-screen">
      {/* Subtle Dark Gradient Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-luxury-black via-luxury-gray/50 to-luxury-black" />
      
      {/* Soft Gold Light Glow */}
      <motion.div 
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] bg-gold/10 blur-[150px] rounded-full z-0 pointer-events-none"
      />
      
      {/* Moving Particles */}
      {particles.map((p) => (
        <motion.div
           key={p.id}
           animate={{
             y: ["0vh", "-100vh"],
             opacity: [0, 0.8, 0],
           }}
           transition={{
             duration: p.duration,
             repeat: Infinity,
             delay: p.delay,
             ease: "linear",
           }}
           className="absolute z-0 bg-gold rounded-full"
           style={{
             width: p.size,
             height: p.size,
             left: `${p.initialX}%`,
             bottom: `${p.initialY}%`,
             filter: "blur(1px)",
           }}
        />
      ))}

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-12 tracking-tight text-white leading-[0.9]">
            BOOK YOUR <span className="text-gradient-gold">SHINE</span><br /> TODAY
          </h2>
          
          <p className="text-xl md:text-3xl text-white/50 mb-20 max-w-3xl leading-relaxed font-light">
            Ready to give your vehicle the treatment it deserves? Contact us now for a professional detailing experience at your doorstep.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-24 w-full">
            {/* Book Now Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto group">
              <Button 
                onClick={() => window.location.hash = '#packages'}
                className="bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-[#FFF9C4] text-luxury-black font-bold text-xl md:text-2xl rounded-full px-12 md:px-24 h-20 w-full flex items-center justify-center gap-4 transition-all shadow-[0_0_30px_rgba(255,215,0,0.2)] border-none glow-gold group-hover:shadow-[0_0_50px_rgba(255,215,0,0.6)] tracking-wide"
              >
                BOOK NOW
              </Button>
            </motion.div>
          </div>
          
          {/* Divider */}
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-16" />

          {/* Contact Info & Socials */}
          <div className="flex flex-col items-center gap-10">
            <div className="text-3xl md:text-4xl font-display font-light tracking-wider text-white/90">
              <span className="text-gold font-bold">+31</span> 06 58852715
            </div>
            
            <div className="flex gap-10">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'TikTok' },
              ].map((social, i) => (
                <motion.a 
                  key={social.label}
                  href="#" 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                  className="group relative flex items-center justify-center p-2"
                >
                   <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                   <social.icon className="w-7 h-7 text-white/30 group-hover:text-gold transition-colors duration-300 relative z-10" />
                </motion.a>
              ))}
            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
