import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  Plus, 
  Minus, 
  Wrench, 
  Wind, 
  User, 
  Dog, 
  ShieldAlert, 
  Sun, 
  Umbrella, 
  ShieldCheck, 
  Layers, 
  Droplets,
  ArrowRight,
  ShoppingCart,
  Diamond,
  Calendar,
  Clock as ClockIcon,
  MapPin,
  User as UserIcon,
  MessageSquare,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Package {
  name: string;
  price: string;
  description: string;
  features: string[];
  color: string;
}

interface Extra {
  id: string;
  name: string;
  price: number;
  icon: React.ComponentType<{ className?: string }>;
}

const EXTRAS: Extra[] = [
  { id: 'engine', name: 'Engine cleaning', price: 50, icon: Wrench },
  { id: 'odor', name: 'Odor treatment', price: 75, icon: Wind },
  { id: 'headliner', name: 'Headliner cleaning', price: 25, icon: User },
  { id: 'pethair', name: 'Pet hair removal', price: 50, icon: Dog },
  { id: 'mold', name: 'Mold treatment', price: 100, icon: ShieldAlert },
  { id: 'headlight', name: 'Headlight polishing', price: 35, icon: Sun },
  { id: 'roof', name: 'Convertible roof cleaning', price: 75, icon: Umbrella },
  { id: 'textile', name: 'Textile protection', price: 35, icon: ShieldCheck },
  { id: 'leather', name: 'Leather treatment', price: 50, icon: Layers },
  { id: 'wetcoat', name: 'Wet coat', price: 25, icon: Droplets },
];

interface BookingFlowProps {
  selectedPackage: Package;
  onBack: () => void;
}

export default function BookingFlow({ selectedPackage, onBack }: BookingFlowProps) {
  const [selectedExtras, setSelectedExtras] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    date: '',
    time: '',
    address: '',
    city: '',
    notes: ''
  });

  const toggleExtra = (id: string) => {
    const newExtras = new Set(selectedExtras);
    if (newExtras.has(id)) {
      newExtras.delete(id);
    } else {
      newExtras.add(id);
    }
    setSelectedExtras(newExtras);
  };

  const basePrice = parseInt(selectedPackage.price);
  const extrasTotal = useMemo(() => {
    return Array.from(selectedExtras).reduce((total, id) => {
      const extra = EXTRAS.find(e => e.id === id);
      return total + (extra?.price || 0);
    }, 0);
  }, [selectedExtras]);

  const finalTotal = basePrice + extrasTotal;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBook = () => {
    if (!showForm) {
      setShowForm(true);
      // Scroll to the main section smoothly, accounting for the navbar
      setTimeout(() => {
        const sectionElement = document.getElementById('booking-section');
        if (sectionElement) {
          const y = sectionElement.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 50);
      return;
    }

    const selectedExtrasList = Array.from(selectedExtras)
      .map(id => {
        const extra = EXTRAS.find(e => e.id === id);
        return `- ${extra?.name}`;
      })
      .join('\n');

    const message = `Olá, eu vim pelo website da Diamond Mobile Carwash e gostaria de requisitar o serviço.

Plano selecionado:
${selectedPackage.name}

Preço base:
€${selectedPackage.price}

Extras escolhidos:
${selectedExtras.size > 0 ? selectedExtrasList : 'Nenhum'}

Preço total:
€${finalTotal}

Data preferida:
${formData.date}

Horário preferido:
${formData.time}

Endereço:
${formData.address}, ${formData.city}

Nome:
${formData.fullName}

Observações:
${formData.notes || 'Nenhuma'}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/31658852715?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="booking-section" className="relative py-24 bg-luxury-black min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video 
          src="/video book.mp4"
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-luxury-black/80" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-12"
        >
          <Button 
            variant="ghost" 
            onClick={showForm ? () => setShowForm(false) : onBack}
            className="text-white/60 hover:text-white hover:bg-white/5"
          >
            <ArrowRight className="rotate-180 mr-2 w-4 h-4" />
            {showForm ? 'Back to Extras' : 'Back to Packages'}
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Package Details & Extras / Form */}
          <div className="lg:col-span-2 space-y-12">
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div
                  key="selection"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-12"
                >
                  {/* Selected Package Summary */}
                  <div className="glass p-8 rounded-3xl border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl -z-10" />
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div>
                        <Badge className="bg-gold/20 text-gold border-gold/20 mb-4 px-4 py-1">Selected Package</Badge>
                        <h2 className="text-4xl font-bold mb-2">{selectedPackage.name}</h2>
                        <p className="text-white/60">{selectedPackage.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-white/40 block mb-1">Base Price</span>
                        <span className="text-4xl font-bold text-gold">€{selectedPackage.price}</span>
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedPackage.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm text-white/70">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center bg-gold/10">
                            <Check className="w-3 h-3 text-gold" />
                          </div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Extras Selection */}
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-bold">Add <span className="text-gradient-blue">Extras</span></h3>
                      <span className="text-sm text-white/40 uppercase tracking-widest font-bold">Optional</span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {EXTRAS.map((extra, i) => {
                        const isSelected = selectedExtras.has(extra.id);
                        return (
                          <motion.div
                            key={extra.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            onClick={() => toggleExtra(extra.id)}
                            className={`group cursor-pointer p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between ${
                              isSelected 
                              ? 'bg-electric-blue/10 border-electric-blue/50 glow-blue' 
                              : 'bg-white/5 border-white/5 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                                isSelected ? 'bg-electric-blue text-white' : 'bg-white/5 text-white/40 group-hover:text-white'
                              }`}>
                                <extra.icon className="w-6 h-6" />
                              </div>
                              <div>
                                <h4 className="font-bold text-sm mb-1">{extra.name}</h4>
                                <span className={`text-xs font-bold ${isSelected ? 'text-electric-blue' : 'text-white/40'}`}>
                                  +€{extra.price}
                                </span>
                              </div>
                            </div>
                            
                            <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                              isSelected 
                              ? 'bg-electric-blue border-electric-blue' 
                              : 'border-white/20 group-hover:border-white/40'
                            }`}>
                              {isSelected ? <Check className="w-4 h-4 text-white" /> : <Plus className="w-3 h-3 text-white/20 group-hover:text-white/40" />}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  id="booking-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass p-8 md:p-12 rounded-3xl border-white/10"
                >
                  <div className="mb-10">
                    <Badge className="bg-electric-blue/20 text-electric-blue border-electric-blue/20 mb-4 px-4 py-1">Final Step</Badge>
                    <h2 className="text-4xl font-bold mb-4">Schedule Your <span className="text-gradient-gold">Carwash</span></h2>
                    <p className="text-white/60">Please provide your details to confirm the booking via WhatsApp.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <UserIcon size={14} className="text-gold" /> Full Name
                      </label>
                      <Input 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="bg-white/5 border-white/10 focus:border-gold/50 h-12 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <Calendar size={14} className="text-gold" /> Preferred Date
                      </label>
                      <Input 
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="bg-white/5 border-white/10 focus:border-gold/50 h-12 rounded-xl text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <ClockIcon size={14} className="text-gold" /> Preferred Time
                      </label>
                      <Input 
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="bg-white/5 border-white/10 focus:border-gold/50 h-12 rounded-xl text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <MapPin size={14} className="text-gold" /> City
                      </label>
                      <Input 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Amsterdam"
                        className="bg-white/5 border-white/10 focus:border-gold/50 h-12 rounded-xl"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <MapPin size={14} className="text-gold" /> Address
                      </label>
                      <Input 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Luxury Street 123"
                        className="bg-white/5 border-white/10 focus:border-gold/50 h-12 rounded-xl"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-white/60 flex items-center gap-2">
                        <MessageSquare size={14} className="text-gold" /> Optional Notes
                      </label>
                      <Textarea 
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any specific instructions for our team..."
                        className="bg-white/5 border-white/10 focus:border-gold/50 min-h-[120px] rounded-xl"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Price Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-8 rounded-3xl border-white/10 glow-gold/5"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">Price Summary</h3>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60">{selectedPackage.name} Package</span>
                    <span className="font-bold">€{selectedPackage.price}</span>
                  </div>

                  {selectedExtras.size > 0 && (
                    <div className="space-y-3 pt-6 border-t border-white/5">
                      <span className="text-xs uppercase tracking-widest font-bold text-white/40">Selected Extras</span>
                      {Array.from(selectedExtras).map(id => {
                        const extra = EXTRAS.find(e => e.id === id);
                        return (
                          <div key={id} className="flex justify-between items-center text-sm">
                            <span className="text-white/70">{extra?.name}</span>
                            <span className="text-electric-blue font-medium">+€{extra?.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="pt-8 mt-8 border-t border-white/10 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/40">Subtotal</span>
                      <span className="text-white/60">€{basePrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/40">Extras</span>
                      <span className="text-electric-blue">€{extrasTotal}</span>
                    </div>
                    <div className="flex justify-between items-end pt-4">
                      <div>
                        <span className="text-xs uppercase tracking-widest font-bold text-gold block mb-1">Final Total</span>
                        <span className="text-4xl font-bold">€{finalTotal}</span>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                        <Diamond className="w-6 h-6 text-gold" />
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleBook}
                    disabled={showForm && (!formData.fullName || !formData.date || !formData.time || !formData.address || !formData.city)}
                    className={`w-full min-h-[64px] font-bold text-sm sm:text-base md:text-lg text-center rounded-2xl transition-all duration-300 mt-8 flex items-center justify-center gap-2 md:gap-3 px-4 ${
                      showForm 
                      ? 'bg-electric-blue hover:bg-electric-blue-glow text-white glow-blue' 
                      : 'bg-gold hover:bg-gold-light text-luxury-black glow-gold'
                    }`}
                  >
                    {showForm ? (
                      <>
                        <Send size={20} className="shrink-0" />
                        <span className="text-center whitespace-normal">SEND BOOKING VIA WHATSAPP</span>
                      </>
                    ) : (
                      <span className="text-center w-full block">BOOK THIS PACKAGE</span>
                    )}
                  </Button>
                  
                  <p className="text-center text-white/30 text-xs mt-6">
                    Professional detailing at your door. <br />
                    Secure your spot via WhatsApp.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
