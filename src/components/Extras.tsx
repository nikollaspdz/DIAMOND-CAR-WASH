import React from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  Wind, 
  User, 
  Dog, 
  ShieldAlert, 
  Sun, 
  Umbrella, 
  ShieldCheck, 
  Layers, 
  Droplets 
} from 'lucide-react';
import { Variants } from 'motion/react';

const extras = [
  { name: 'Motor cleaning', icon: Wrench, variant: 'rotate' },
  { name: 'Odor treatment', icon: Wind, variant: 'drift' },
  { name: 'Headliner cleaning', icon: User, variant: 'scale' },
  { name: 'Pet hair removal', icon: Dog, variant: 'wiggle' },
  { name: 'Mold treatment', icon: ShieldAlert, variant: 'pulse' },
  { name: 'Headlight polishing', icon: Sun, variant: 'spin' },
  { name: 'Convertible roof cleaning', icon: Umbrella, variant: 'bounce' },
  { name: 'Textile protection', icon: ShieldCheck, variant: 'scale' },
  { name: 'Leather treatment', icon: Layers, variant: 'float' },
  { name: 'Wet coat', icon: Droplets, variant: 'pulse' },
];

const iconVariants: Record<string, Variants> = {
  rotate: { hover: { rotate: 15, transition: { type: 'spring', stiffness: 300 } } },
  drift: { hover: { x: 5, transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.5 } } },
  scale: { hover: { scale: 1.2, transition: { duration: 0.3 } } },
  wiggle: { hover: { rotate: [0, -10, 10, -10, 10, 0], transition: { duration: 0.5 } } },
  pulse: { hover: { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 1 } } },
  spin: { hover: { rotate: 360, transition: { duration: 2, ease: "linear", repeat: Infinity } } },
  bounce: { hover: { y: -5, transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.4 } } },
  float: { hover: { y: -3, transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.6 } } },
};

export default function Extras() {
  return (
    <section id="extras" className="py-24 bg-luxury-gray relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              ADDITIONAL <span className="text-gradient-blue">SERVICES</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg"
            >
              Customize your detailing experience with our specialized add-on services designed for specific needs.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block glass-blue px-6 py-3 rounded-full"
          >
            <span className="text-electric-blue font-bold tracking-widest uppercase text-xs">Premium Add-ons</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {extras.map((extra, i) => (
            <motion.div
              key={extra.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover="hover"
              variants={{
                hover: { 
                  scale: 1.05, 
                  backgroundColor: 'rgba(0, 127, 255, 0.1)',
                  transition: { duration: 0.3 }
                }
              }}
              className="glass p-8 rounded-2xl flex flex-col items-center justify-center text-center gap-4 group transition-all duration-300 border-white/5 hover:border-electric-blue/30 cursor-pointer"
            >
              <motion.div 
                variants={iconVariants[extra.variant as keyof typeof iconVariants]}
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-electric-blue/20 transition-colors"
              >
                <extra.icon className="w-6 h-6 text-white/60 group-hover:text-electric-blue transition-colors" />
              </motion.div>
              <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">
                {extra.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-blue/5 blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] -z-10" />
    </section>
  );
}
