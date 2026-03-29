import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Clock, Award } from 'lucide-react';

const features = [
  {
    title: 'Steam Technology',
    description: 'Advanced steam cleaning that sanitizes and restores without harsh chemicals.',
    icon: Zap,
  },
  {
    title: 'Premium Products',
    description: 'We use only the highest-grade waxes, sealants, and ceramic coatings.',
    icon: Award,
  },
  {
    title: 'Mobile Convenience',
    description: 'Professional detailing at your home or office. We save you time.',
    icon: Clock,
  },
  {
    title: 'Expert Care',
    description: 'Trained professionals who treat your vehicle like their own.',
    icon: Shield,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              MORE THAN A <br />
              <span className="text-gradient-gold italic">CAR WASH</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 leading-relaxed">
              Diamond Mobile Carwash delivers professional detailing using modern steam cleaning technology. Our mission is to restore your vehicle's shine while providing a premium customer experience.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <div key={feature.title} className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 p-4">
              <video 
                src="/13643262_1080_1920_30fps.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-2xl transition-all duration-700"
              />
            </div>
            
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass-blue p-6 rounded-2xl glow-blue hidden md:block"
            >
              <div className="text-electric-blue font-bold text-2xl">5.0</div>
              <div className="text-white/60 text-xs uppercase tracking-widest font-bold">Rating</div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass-gold p-6 rounded-2xl glow-gold hidden md:block"
            >
              <div className="text-gold font-bold text-2xl">10k+</div>
              <div className="text-white/60 text-xs uppercase tracking-widest font-bold">Cars Shined</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
