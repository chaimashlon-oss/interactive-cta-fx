import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../Navbar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner';
import { Loader2, Send, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';

interface LandingLayoutProps {
  children: React.ReactNode;
}

export const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Corporate inquiry received. Our team will contact you within 24 hours.");
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="relative min-h-screen bg-black">
      <Navbar />
      <main className="pb-32">
        {children}
      </main>
      
      <footer className="bg-zinc-950 border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            {/* Left side: Contact Info & Branding */}
            <div className="space-y-8">
              <div>
                <div className="text-4xl font-black tracking-tighter text-white italic mb-4">VANTAGE<span className="text-primary">.SO</span></div>
                <p className="text-zinc-400 text-lg max-w-md">
                  The premier Global Peer-to-Peer ecosystem for high-end digital assets, luxury goods, and enterprise-grade services.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-zinc-400">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>corporate@vantage.so</span>
                </div>
                <div className="flex items-center gap-4 text-zinc-400">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span>Vantage Tower, Financial District, Global</span>
                </div>
                <div className="flex items-center gap-4 text-zinc-400">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-primary/60">Escrow Protection Guaranteed</span>
                </div>
              </div>

              <div className="flex gap-4">
                {['Twitter', 'Discord', 'Telegram', 'Instagram'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-zinc-500 hover:bg-primary hover:text-black transition-all duration-300">
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-current rounded-full" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right side: Contact Form */}
            <div className="glass-panel p-8 rounded-3xl relative">
              <div className="absolute -top-4 -right-4 bg-primary text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                Strategic Inquiries
              </div>
              <h3 className="text-2xl font-bold mb-6 text-white">Corporate Contact</h3>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Name</label>
                    <Input placeholder="Your Name" className="bg-white/5 border-white/10 h-12 focus:border-primary/50" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Email</label>
                    <Input type="email" placeholder="corporate@email.com" className="bg-white/5 border-white/10 h-12 focus:border-primary/50" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Company Name</label>
                  <Input placeholder="Vantage Corp" className="bg-white/5 border-white/10 h-12 focus:border-primary/50" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Message</label>
                  <Textarea placeholder="Describe your strategic inquiry..." className="bg-white/5 border-white/10 min-h-[120px] focus:border-primary/50" required />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-white text-black font-black uppercase tracking-tighter transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
            <div className="text-zinc-600 text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
              <span>© 2024 VANTAGE OFFICIAL HQ | ALL RIGHTS RESERVED</span>
              <Link to="/office-vantage" className="opacity-10 hover:opacity-100 transition-opacity cursor-default">
                <ShieldCheck className="w-3 h-3" />
              </Link>
            </div>
            
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Security Protocol</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
