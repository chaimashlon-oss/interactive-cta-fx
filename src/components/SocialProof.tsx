import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Alexandra Vance",
    role: "Marketing Director at LUXE Wear",
    content: "VantageSocial redefined our digital presence. In 6 months, our direct-to-consumer sales increased by 240% through their revolutionary fashion-tech approach.",
    avatar: "https://i.pravatar.cc/150?u=alexandra",
    brand: "LUXE Wear"
  },
  {
    name: "David Chen",
    role: "Founder of QUANTUM Tech",
    content: "The analytics-driven strategy provided by the VantageSocial team allowed us to penetrate the European market with surgical precision. Truly world-class.",
    avatar: "https://i.pravatar.cc/150?u=david",
    brand: "QUANTUM Tech"
  },
];

export const SocialProof: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-white/10 pb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-bold uppercase tracking-widest mb-4 border border-green-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Performance
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">Trusted by Corporate <br />Heavyweights</h2>
            <p className="text-white/60 text-xl leading-relaxed">
              We maintain exclusive partnerships with leading brands in the fashion and technology sectors, delivering consistent, scalable growth.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-6 py-3 rounded-full border border-yellow-500/20">
              <Star className="w-6 h-6 fill-current" />
              <span className="font-bold text-xl text-white">4.9/5 TrustScore</span>
            </div>
            <p className="text-sm text-white/40 font-medium uppercase tracking-widest">Based on 50+ Global Brands</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="relative overflow-hidden border-white/10 bg-zinc-900/40 hover:border-primary/30 transition-colors shadow-none hover:shadow-2xl hover:shadow-primary/5 backdrop-blur-sm">
                <div className="absolute top-0 right-0 p-12 opacity-5">
                  <Quote className="w-32 h-32 rotate-180 text-white" />
                </div>
                <CardContent className="p-10">
                  <div className="flex gap-1 text-yellow-500 mb-8">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-2xl mb-10 font-medium leading-relaxed italic text-white/90">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-14 h-14 border-2 border-primary/30">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-bold text-lg text-white">{testimonial.name}</h4>
                        <p className="text-sm text-white/40">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="text-xs font-black tracking-widest uppercase opacity-20 hidden sm:block text-white">
                      {testimonial.brand}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};