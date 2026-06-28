import React from 'react';
import { motion } from 'framer-motion';
import { Search, Book, PlayCircle, MessageSquare, Zap, Shield, Rocket, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';

const categories = [
  { icon: Zap, title: 'Getting Started', desc: 'Master the basics of the Vantage ecosystem in minutes.', color: 'text-yellow-500' },
  { icon: Shield, title: 'Account & Security', desc: 'Manage your identity and high-authority verification.', color: 'text-blue-500' },
  { icon: Rocket, title: 'Growth Strategies', desc: 'Learn how elite agencies scale using our toolset.', color: 'text-primary' },
  { icon: Globe, title: 'Network Access', desc: 'Guide to connecting with investors and private groups.', color: 'text-purple-500' },
];

export const HelpCenter = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          How can we help you <span className="text-primary italic">scale</span>?
        </motion.h1>
        <div className="max-w-2xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search documentation, guides, and tutorials..." 
            className="w-full pl-12 h-14 bg-zinc-900/50 border-white/10 rounded-2xl text-lg focus:ring-primary/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-zinc-900/30 border-white/5 hover:border-primary/50 transition-all cursor-pointer group">
              <CardContent className="p-6">
                <cat.icon className={`w-8 h-8 mb-4 ${cat.color} group-hover:scale-110 transition-transform`} />
                <h3 className="font-bold text-xl mb-2">{cat.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{cat.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-8">Popular Resources</h2>
          <div className="space-y-4">
            {[
              { title: 'The 2024 High-Authority Playbook', type: 'Guide', icon: Book },
              { title: 'Setting up your Client Portal', type: 'Video', icon: PlayCircle },
              { title: 'Understanding the Ranking Algorithm', type: 'Docs', icon: Shield },
              { title: 'Networking with Top-Tier Agencies', type: 'Community', icon: MessageSquare },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <item.icon className="w-5 h-5 text-primary" />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.title}</h4>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{item.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-primary/5 rounded-3xl p-10 border border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10" />
          <h2 className="text-3xl font-bold mb-4">Can't find what you need?</h2>
          <p className="text-zinc-400 mb-8">
            Our expert support team is available 24/7 to help you navigate the Vantage ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-all">
              Contact Support
            </button>
            <button className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
