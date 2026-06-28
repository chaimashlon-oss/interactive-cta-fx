import React from 'react';
import { ShieldCheck, Users, Globe, Wallet, BadgeCheck, MessageSquare, Zap, BarChart3 } from 'lucide-react';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Global Escrow Protection",
    description: "Our military-grade escrow system holds funds securely until delivery is confirmed by the buyer.",
    icon: ShieldCheck,
    color: "bg-primary/20 text-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/general-marketplace-hero-281e82e2-1782040043633.webp"
  },
  {
    title: "Verified Global Vendors",
    description: "Every vendor undergoes a multi-step verification process to ensure authenticity and reliability across borders.",
    icon: BadgeCheck,
    color: "bg-primary/10 text-primary",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/royal-verification-badge-18dd7a96-1782040044811.webp"
  },
  {
    title: "P2P Asset Exchange",
    description: "The world's first truly decentralized experience for trading high-value physical and digital assets.",
    icon: Globe,
    color: "bg-accent/10 text-accent",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/digital-assets-marketplace-4c3113f9-1782100953838.webp"
  },
  {
    title: "Multi-Currency Support",
    description: "Seamlessly trade using Fiat or Cryptocurrencies (BTC, ETH, USDC) with instant settlement capability.",
    icon: Wallet,
    color: "bg-secondary/10 text-secondary",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/safe-global-trading-escrow-50673fe5-1782100954752.webp"
  },
  {
    title: "Real-Time Negotiation",
    description: "Internal encrypted chat system for buyers and vendors to discuss details and finalize deals securely.",
    icon: MessageSquare,
    color: "bg-primary/10 text-primary",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/professional-services-marketplace-0593f0c0-1782100955127.webp"
  },
  {
    title: "Enterprise Direct",
    description: "High-volume direct trading channels for institutional clients and bulk asset transfers.",
    icon: BarChart3,
    color: "bg-accent/20 text-accent",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop"
  },
  {
    title: "Conflict Resolution",
    description: "Dedicated arbitration team to handle any disputes fairly and ensure a smooth marketplace experience.",
    icon: Users,
    color: "bg-secondary/10 text-secondary",
    image: "https://images.unsplash.com/photo-1521791136366-3e253e8fd38c?q=80&w=1738&auto=format&fit=crop"
  },
  {
    title: "Instant Settlements",
    description: "Once delivery is confirmed, vendors receive their funds immediately with minimal withdrawal delays.",
    icon: Zap,
    color: "bg-secondary/20 text-secondary",
    image: "https://images.unsplash.com/photo-1518186239717-2a7b71a04b90?q=80&w=1674&auto=format&fit=crop"
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4 border border-primary/20">
            SECURITY INFRASTRUCTURE
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white tracking-tighter uppercase">The Standard for Secure P2P</h2>
          <p className="text-2xl text-white/60 leading-relaxed font-medium">
            Join elite traders using our military-grade infrastructure to exchange high-value assets across the globe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full relative overflow-hidden border-white/5 hover:border-primary/20 transition-all duration-500 group bg-zinc-900/40 backdrop-blur-sm rounded-[2rem]">
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity">
                  <img src={feature.image} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                
                <div className="relative p-8 h-full flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-2xl`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <CardTitle className="text-3xl mb-4 text-white font-black tracking-tight">{feature.title}</CardTitle>
                  <CardDescription className="text-lg leading-relaxed text-white/50 font-medium">
                    {feature.description}
                  </CardDescription>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
