import React from 'react';
import { Instagram, Twitter, Linkedin, Youtube, ExternalLink, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const socialPlatforms = [
  {
    name: 'Instagram',
    icon: Instagram,
    handle: '@vantage_social',
    followers: '45K+',
    color: 'hover:text-pink-500',
    link: 'https://instagram.com'
  },
  {
    name: 'X (Twitter)',
    icon: Twitter,
    handle: '@vantage_smm',
    followers: '12K+',
    color: 'hover:text-blue-400',
    link: 'https://twitter.com'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    handle: 'Vantage Social Marketing',
    followers: '8K+',
    color: 'hover:text-blue-700',
    link: 'https://linkedin.com'
  },
  {
    name: 'YouTube',
    icon: Youtube,
    handle: 'Vantage Strategies',
    followers: '100K+',
    color: 'hover:text-red-600',
    link: 'https://youtube.com'
  }
];

export const SocialLinks = () => {
  return (
    <section className="py-24 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight text-white">Connect With Our Ecosystem</h2>
              <p className="text-xl text-white/60">
                Follow our daily insights and case studies across all major platforms. We practice what we preach.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {socialPlatforms.map((platform, index) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group hover:shadow-lg transition-all duration-300 border-none bg-zinc-900/40 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-primary/10 transition-colors ${platform.color}`}>
                            <platform.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-white">{platform.name}</h3>
                            <p className="text-sm text-white/40">{platform.handle}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium text-primary uppercase tracking-wider">{platform.followers}</p>
                          <a 
                            href={platform.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-xs text-white/40 hover:text-white transition-colors"
                          >
                            Visit <ExternalLink className="ml-1 w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Button variant="outline" className="group border-white/10 hover:bg-white/5 text-white" asChild>
              <a href="https://vantage-social.com/links" target="_blank" rel="noopener noreferrer">
                <Globe className="mr-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
                View All Featured Links
              </a>
            </Button>
          </div>

          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/king-fish-driving-hypercar-c6aa4583-1781207666994.webp" 
                alt="Social Dashboard" 
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};