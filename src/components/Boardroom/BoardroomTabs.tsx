import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Users, Briefcase, ChevronRight, Circle } from 'lucide-react';
import { RoomView } from './RoomView';
import { getSystemSettings } from '../../lib/db';

export const BoardroomTabs = () => {
  const [activeTab, setActiveTab] = useState<'selection' | 'sellers' | 'buyers'>('selection');
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      const settings = await getSystemSettings();
      setIsEnabled(settings.boardroomsEnabled);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!isEnabled) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl m-4">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <LayoutGrid className="w-10 h-10 text-primary animate-pulse" />
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Boardrooms Offline</h2>
        <p className="text-zinc-500 max-w-md">The collaborative boardrooms are currently closed by administration. Please check back later during active trading sessions.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-[80vh] w-full max-w-7xl mx-auto p-4 md:p-8 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coins-316f101d-1782389875629.webp" 
          className="absolute top-10 left-10 w-32 h-32 animate-float-slow"
          alt="" 
        />
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coins-316f101d-1782389875629.webp" 
          className="absolute bottom-20 right-20 w-48 h-48 animate-float-delayed"
          alt="" 
        />
      </div>

      {/* Header / Selection Indicator */}
      <div className="flex flex-col items-center mb-12 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/crowned-king-fish-king-emblem-515b07b0-1782389875808.webp" 
            className="w-16 h-16 object-contain rounded-2xl shadow-2xl shadow-primary/20 border border-primary/20"
            alt="Vantage Royal Emblem" 
          />
          <h1 className="text-4xl font-black uppercase tracking-tighter italic">Vantage Boardrooms</h1>
        </div>
        
        {/* Instagram style dots */}
        <div className="flex items-center gap-2">
          <button onClick={() => setActiveTab('selection')} className={`transition-all duration-300 ${activeTab === 'selection' ? 'w-8 h-2 bg-primary rounded-full' : 'w-2 h-2 bg-white/20 rounded-full hover:bg-white/40'}`} />
          <button onClick={() => setActiveTab('sellers')} className={`transition-all duration-300 ${activeTab === 'sellers' ? 'w-8 h-2 bg-primary rounded-full' : 'w-2 h-2 bg-white/20 rounded-full hover:bg-white/40'}`} />
          <button onClick={() => setActiveTab('buyers')} className={`transition-all duration-300 ${activeTab === 'buyers' ? 'w-8 h-2 bg-primary rounded-full' : 'w-2 h-2 bg-white/20 rounded-full hover:bg-white/40'}`} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'selection' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {/* Sellers Room Card */}
            <motion.button
              whileHover={{ scale: 1.02, translateY: -5 }}
              onClick={() => setActiveTab('sellers')}
              className="group relative h-[400px] overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-primary/10 text-left"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <div className="relative p-10 h-full flex flex-col justify-end">
                <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                  <Briefcase className="w-7 h-7 text-black" />
                </div>
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-white">Sellers Corporate<br/>Boardroom</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">Coordinate supply parameters, market inventory, and strategic pricing structures with verified corporations.</p>
                <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
                  Enter Room <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.button>

            {/* Buyers Room Card */}
            <motion.button
              whileHover={{ scale: 1.02, translateY: -5 }}
              onClick={() => setActiveTab('buyers')}
              className="group relative h-[400px] overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-500/10 text-left"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <div className="relative p-10 h-full flex flex-col justify-end">
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-500/20">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-white">Buyers Consumer<br/>Boardroom</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">Enterprise-tier clients and buyers consolidate feedback, assess trust metrics, and align demand patterns.</p>
                <div className="flex items-center gap-2 text-blue-500 font-black uppercase tracking-widest text-xs">
                  Enter Room <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.button>
          </motion.div>
        )}

        {activeTab === 'sellers' && (
          <motion.div
            key="sellers"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full"
          >
            <RoomView roomId="sellers" onBack={() => setActiveTab('selection')} />
          </motion.div>
        )}

        {activeTab === 'buyers' && (
          <motion.div
            key="buyers"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full"
          >
            <RoomView roomId="buyers" onBack={() => setActiveTab('selection')} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(-10deg); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 12s ease-in-out infinite;
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};
