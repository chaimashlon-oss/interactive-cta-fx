import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Users, ShieldCheck, BadgeCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: string;
  role?: string;
  isOfficial?: boolean;
}

export const CommunityChat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', user: 'vantage', text: 'Welcome to the Vantage community! How can we help you scale today?', timestamp: '10:00 AM', isOfficial: true, role: 'Official Authority' },
    { id: '2', user: 'Kalkun_Angel', text: 'Just secured a 50k seed for my client using Vantage tools! 🔥', timestamp: '10:05 AM', role: 'King Angel' },
    { id: '3', user: 'Investor_A', text: 'Looking for new SaaS opportunities in the logistics sector.', timestamp: '10:12 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg: Message = {
      id: Date.now().toString(),
      user: user?.username || 'Anonymous',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-4"
        >
          <Users className="w-4 h-4" />
          <span>Global Community</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Vantage Network</h1>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Connect with 500k+ users, investors, and elite agencies in our high-authority ecosystem.
        </p>
      </div>

      <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl h-[600px] flex flex-col">
        <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Live Ecosystem Feed
          </CardTitle>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              12,402 Active
            </span>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <span className={`font-bold ${msg.isOfficial ? 'text-primary' : 'text-white'}`}>
                  @{msg.user}
                </span>
                {msg.isOfficial && <BadgeCheck className="w-4 h-4 text-primary fill-primary/20" />}
                {msg.role && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${msg.role === 'King Angel' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : 'bg-primary/10 border-primary/20 text-primary'}`}>
                    {msg.role}
                  </span>
                )}
                <span className="text-[10px] text-zinc-500 ml-auto">{msg.timestamp}</span>
              </div>
              <p className="text-zinc-300 text-sm bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5">
                {msg.text}
              </p>
            </motion.div>
          ))}
        </CardContent>
        <div className="p-4 border-t border-white/5 bg-black/20">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Share an update or ask a question..."
              className="bg-zinc-800/50 border-white/10"
            />
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-black font-bold">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5">
          <ShieldCheck className="w-8 h-8 text-primary mb-4" />
          <h3 className="font-bold mb-2">Verified Only</h3>
          <p className="text-sm text-zinc-500">Every profile is identity-verified to ensure high-quality professional interactions.</p>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5">
          <BadgeCheck className="w-8 h-8 text-primary mb-4" />
          <h3 className="font-bold mb-2">Authority Status</h3>
          <p className="text-sm text-zinc-500">Earn badges like "King Angel" or "Elite Vendor" based on your performance and contributions.</p>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5">
          <Users className="w-8 h-8 text-primary mb-4" />
          <h3 className="font-bold mb-2">Networking</h3>
          <p className="text-sm text-zinc-500">Directly connect with top-tier agencies and founders in the Vantage private network.</p>
        </div>
      </div>
    </div>
  );
};
