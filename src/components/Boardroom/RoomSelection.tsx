import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Building2, Users, ArrowRight, Crown } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

interface RoomSelectionProps {
  onSelect: (room: 'sellers' | 'buyers') => void;
}

export const RoomSelection: React.FC<RoomSelectionProps> = ({ onSelect }) => {
  const kingFishLogo = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/crowned-king-fish-logo-a86a6a49-1782380253676.webp";

  return (
    <div className="max-w-6xl mx-auto px-6 h-full flex flex-col items-center justify-center">
      <div className="text-center mb-16 relative">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-6 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
            <img 
              src={kingFishLogo} 
              alt="Vantage Sovereign Emblem" 
              className="w-32 h-32 object-contain relative z-10 drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]"
            />
          </div>
        </motion.div>
        
        <h1 className="text-5xl font-black tracking-tighter mb-4 italic">
          VANTAGE <span className="text-primary">BOARDROOMS</span>
        </h1>
        <p className="text-zinc-500 max-w-lg mx-auto uppercase text-[10px] font-bold tracking-[0.2em]">
          Elite Governance & Strategic Alignment Chambers
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full">
        {/* Sellers Boardroom */}
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Card 
            className="bg-zinc-900/50 border-white/5 overflow-hidden group cursor-pointer hover:border-primary/30 transition-all"
            onClick={() => onSelect('sellers')}
          >
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
              <Building2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 text-primary/20 group-hover:text-primary/40 transition-all group-hover:scale-110" />
              <div className="absolute top-4 left-4 z-20">
                <div className="px-2 py-1 rounded bg-primary/20 border border-primary/30 text-primary text-[8px] font-black uppercase tracking-widest">
                  Verified Corps Only
                </div>
              </div>
            </div>
            <CardContent className="p-8 relative">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">Sellers' Corporate Boardroom</h3>
              <p className="text-zinc-400 text-sm mb-6">
                Dedicated space for verified corporations to coordinate supply parameters, market inventory, and pricing structures.
              </p>
              <Button className="w-full bg-white/5 hover:bg-primary hover:text-black group-hover:bg-primary group-hover:text-black border-white/10 transition-all h-12 font-bold uppercase tracking-tighter">
                Enter Chamber <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Buyers Boardroom */}
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Card 
            className="bg-zinc-900/50 border-white/5 overflow-hidden group cursor-pointer hover:border-secondary/30 transition-all"
            onClick={() => onSelect('buyers')}
          >
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
              <div className="absolute inset-0 bg-secondary/10 group-hover:bg-secondary/20 transition-colors" />
              <Users className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 text-secondary/20 group-hover:text-secondary/40 transition-all group-hover:scale-110" />
              <div className="absolute top-4 left-4 z-20">
                <div className="px-2 py-1 rounded bg-secondary/20 border border-secondary/30 text-secondary text-[8px] font-black uppercase tracking-widest">
                  Enterprise Tier
                </div>
              </div>
            </div>
            <CardContent className="p-8 relative">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-secondary transition-colors">Buyers' Consumer Boardroom</h3>
              <p className="text-zinc-400 text-sm mb-6">
                Distinct channel for enterprise clients to consolidate feedback, assess trust metrics, and align demand patterns.
              </p>
              <Button className="w-full bg-white/5 hover:bg-secondary hover:text-black group-hover:bg-secondary group-hover:text-black border-white/10 transition-all h-12 font-bold uppercase tracking-tighter">
                Enter Chamber <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="mt-12 flex items-center gap-2 text-zinc-600 uppercase text-[8px] font-black tracking-[0.3em]">
        <Shield className="w-3 h-3" />
        Secure Encrypted Environment
      </div>
    </div>
  );
};
