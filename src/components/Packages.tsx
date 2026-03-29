import React from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Package {
  name: string;
  price: string;
  description: string;
  features: string[];
  color: string;
  popular?: boolean;
}

const packages: Package[] = [
  {
    name: 'Basic',
    price: '65',
    description: 'Essential exterior wash and interior vacuum.',
    features: ['Exterior Wash', 'Interior Vacuum', 'Window Cleaning', 'Tire Shine'],
    color: 'white',
  },
  {
    name: 'Basic Plus',
    price: '100',
    description: 'Deep exterior cleaning with basic interior detailing.',
    features: ['Basic Features', 'Hand Wax', 'Dashboard Polish', 'Door Jambs'],
    color: 'electric-blue',
    popular: true,
  },
  {
    name: 'Pro',
    price: '150',
    description: 'Full professional detailing for a showroom finish.',
    features: ['Basic Plus Features', 'Steam Cleaning', 'Clay Bar Treatment', 'Leather Conditioning'],
    color: 'gold',
  },
  {
    name: 'Diamond',
    price: '225',
    description: 'The ultimate luxury treatment for your vehicle.',
    features: ['Pro Features', 'Ceramic Coating', 'Engine Bay Cleaning', 'Odor Removal'],
    color: 'gold-light',
  },
];

interface PackagesProps {
  onSelect?: (pkg: Package) => void;
}

export default function Packages({ onSelect }: PackagesProps) {
  return (
    <section id="packages" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            OUR <span className="text-gradient-gold">PACKAGES</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Choose the perfect level of care for your vehicle. From essential maintenance to complete restoration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className={`h-full flex flex-col glass relative overflow-hidden group transition-all duration-500 hover:border-${pkg.color}/50`}>
                {pkg.popular && (
                  <div className="absolute top-0 right-0">
                    <Badge className="bg-electric-blue text-white rounded-none rounded-bl-lg px-4 py-1 font-bold uppercase tracking-tighter">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pb-8">
                  <CardTitle className="text-2xl font-bold mb-2">{pkg.name}</CardTitle>
                  <CardDescription className="text-white/40">{pkg.description}</CardDescription>
                  <div className="mt-6 flex items-baseline">
                    <span className="text-sm text-white/40 mr-1">Starting at</span>
                    <span className={`text-4xl font-bold text-${pkg.color === 'white' ? 'white' : pkg.color}`}>€{pkg.price}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <ul className="space-y-4">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center bg-${pkg.color === 'white' ? 'white/10' : pkg.color + '/10'}`}>
                          <Check className={`w-3 h-3 text-${pkg.color === 'white' ? 'white' : pkg.color}`} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="pt-8">
                  <Button 
                    onClick={() => onSelect?.(pkg)}
                    className={`w-full py-6 rounded-xl font-bold transition-all duration-300 ${
                      pkg.color === 'gold' || pkg.color === 'gold-light' 
                      ? 'bg-gold hover:bg-gold-light text-luxury-black glow-gold' 
                      : pkg.color === 'electric-blue'
                      ? 'bg-electric-blue hover:bg-electric-blue-glow text-white glow-blue'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    SELECT PACKAGE
                  </Button>
                </CardFooter>
                
                {/* Hover Glow Effect */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-${pkg.color === 'white' ? 'white' : pkg.color}`} />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
