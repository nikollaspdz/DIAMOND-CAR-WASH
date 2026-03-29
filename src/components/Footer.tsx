import React from 'react';
import { Diamond } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="py-12 bg-luxury-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.imgur.com/OLH58MJ.png" 
              alt="Diamond Mobile Carwash Logo" 
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg font-display font-bold tracking-tighter">
              DIAMOND<span className="text-gold">MOBILE</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
          
          <div className="text-sm text-white/40">
            © {new Date().getFullYear()} Diamond Mobile Carwash. All rights reserved.
          </div>
        </div>
        
        <Separator className="bg-white/5 mb-12" />
        
        <div className="text-center text-[10vw] font-bold text-white/[0.02] select-none pointer-events-none tracking-tighter leading-none">
          DIAMOND MOBILE
        </div>
      </div>
    </footer>
  );
}
