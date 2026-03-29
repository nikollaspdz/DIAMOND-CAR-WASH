import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const reviews = [
  {
    name: 'Marco Rossi',
    text: 'The attention to detail is insane. My car looks better than the day I bought it from the showroom. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Sophie van den Berg',
    text: 'Professional, punctual, and the steam cleaning really made a difference for the interior. No chemical smell, just fresh.',
    rating: 5,
  },
  {
    name: 'Lars Janssen',
    text: 'Best mobile service in the city. They brought everything needed and were finished exactly on time. Worth every euro.',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            CLIENT <span className="text-gradient-blue">TESTIMONIALS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="glass h-full border-white/5 relative group hover:border-electric-blue/30 transition-all duration-500">
                <CardContent className="pt-12 pb-8 px-8">
                  <Quote className="absolute top-6 left-6 w-8 h-8 text-electric-blue/20 group-hover:text-electric-blue/40 transition-colors" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  
                  <p className="text-white/70 italic mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gray to-luxury-black border border-white/10 flex items-center justify-center font-bold text-electric-blue">
                      {review.name.charAt(0)}
                    </div>
                    <span className="font-bold text-white">{review.name}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}
