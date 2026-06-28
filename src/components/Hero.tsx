import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, ArrowRight, Zap, Target, TrendingUp, ShieldCheck, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3e3e3e,transparent)] opacity-20" />
      <div className="absolute top-0 left-0 w-full h-full bg-black -z-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-xs mb-8"
          >
            <Zap className="w-3 h-3 fill-primary" />
            <span className="font-medium tracking-wide uppercase text-[10px]">Vantage Global P2P v4.0 is Live</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            className="mb-6 flex items-center justify-center gap-2 text-primary font-black uppercase tracking-[0.4em] text-[10px]"
          >
            <ShieldCheck className="w-4 h-4" /> 100% MILITARY-GRADE ESCROW
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-[0.85] uppercase"
          >
            Secure <br />
            <span className="text-primary italic">Global Commerce.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            The world's most secure peer-to-peer ecosystem. 
            Trade premium digital assets and luxury goods with absolute confidence through our verified global network.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-black font-black px-8 h-14 text-lg rounded-2xl group transition-all duration-300"
              onClick={() => navigate('/signup?role=vendor')}
            >
              Register as Vendor
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/10 hover:bg-white/5 text-white font-bold px-8 h-14 text-lg rounded-2xl"
              onClick={() => navigate('/signup?role=buyer')}
            >
              Join as Buyer
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 pt-10 border-t border-white/5"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-8">Trusted by 500k+ traders & elite vendors worldwide</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
              <div className="flex items-center justify-center gap-2">
                <Target className="w-5 h-5" />
                <span className="font-bold tracking-tighter">ACCELERATOR</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <span className="font-bold tracking-tighter">SCALED.VC</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="font-bold tracking-tighter">SECURE_NET</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Globe className="w-5 h-5" />
                <span className="font-bold tracking-tighter">GLOBAL_ELITE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
