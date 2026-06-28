import React from 'react';
import { Diamond, Briefcase, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Digital Assets',
    description: 'Trade domains, social media accounts, and rare digital collectibles with verified authenticity.',
    icon: Cpu,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/digital-assets-marketplace-4c3113f9-1782100953838.webp'
  },
  {
    title: 'Luxury Goods',
    description: 'High-end watches, limited edition apparel, and automotive masterpieces from global collectors.',
    icon: Diamond,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/luxury-goods-marketplace-e3821b38-1782100954361.webp'
  },
  {
    title: 'Professional Services',
    description: 'Hire experts for development, consulting, and creative work with milestones and escrow.',
    icon: Briefcase,
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/professional-services-marketplace-0593f0c0-1782100955127.webp'
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white tracking-tighter uppercase">Marketplace Verticals</h2>
          <p className="text-white/60 text-2xl max-w-2xl mx-auto font-medium">
            Explore specialized ecosystems curated for the next generation of global traders.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-zinc-900/50 border border-white/10 hover:border-primary/50 transition-all duration-500"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 backdrop-blur-md text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-black transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-black mb-4 text-white tracking-tight">{service.title}</h3>
                  <p className="text-white/60 text-lg leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
