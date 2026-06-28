import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { MoveLeft, Compass } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative inline-block"
        >
          <div className="p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
            <Compass className="w-24 h-24 text-primary animate-pulse" />
          </div>
          <div className="absolute -top-4 -right-4 bg-primary text-black font-black px-4 py-2 rounded-xl text-xl rotate-12 shadow-xl">
            404
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white"
          >
            Lost in <span className="text-primary italic">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-lg md:text-xl max-w-lg mx-auto leading-relaxed"
          >
            Even the most elite travelers occasionally stray from the path. 
            Allow us to guide you back to the main entrance.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button 
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-black font-bold px-8 h-14 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            <Link to="/" className="flex items-center gap-2">
              <MoveLeft className="w-5 h-5" />
              Return to VantageSocial
            </Link>
          </Button>
        </motion.div>
      </div>

      <footer className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-white/20 text-xs tracking-widest uppercase font-medium">
          Error Code: VOID-404-ELITE
        </p>
      </footer>
    </div>
  );
};

export default NotFound;
