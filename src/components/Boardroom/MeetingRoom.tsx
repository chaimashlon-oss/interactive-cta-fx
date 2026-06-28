import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Send, ArrowLeft, Coins, Crown, MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { toast } from 'sonner';

interface Participant {
  id: string;
  name: string;
  avatar: string;
  isUser: boolean;
  text: string;
}

interface MeetingRoomProps {
  type: 'sellers' | 'buyers';
  onBack: () => void;
}

export const MeetingRoom: React.FC<MeetingRoomProps> = ({ type, onBack }) => {
  const [message, setMessage] = useState('');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const kingFishLogo = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/crowned-king-fish-logo-a86a6a49-1782380253676.webp";
  const avatar1 = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/robotic-avatar-1-adc92bfe-1782380253877.webp";
  const avatar2 = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/robotic-avatar-2-b88f65a9-1782380253147.webp";

  useEffect(() => {
    const initialParticipants: Participant[] = [
      { id: '1', name: 'Vantage Bot Alpha', avatar: avatar1, isUser: false, text: type === 'sellers' ? 'Supply parameters verified.' : 'Demand patterns aligned.' },
      { id: '2', name: 'Executive AI', avatar: avatar2, isUser: false, text: 'Standing by for strategic input...' },
      { id: 'user', name: 'You (Delegate)', avatar: avatar1, isUser: true, text: '' }
    ];
    setParticipants(initialParticipants);
  }, [type, avatar1, avatar2]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setParticipants(prev => prev.map(p => 
      p.isUser ? { ...p, text: message } : p
    ));
    
    setMessage('');
    toast.success("Broadcasting to digital text-boards...");
  };

  const themeColor = type === 'sellers' ? 'bg-primary' : 'bg-secondary';
  const textColor = type === 'sellers' ? 'text-primary' : 'text-secondary';

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto p-4 md:p-8">
      {/* Room Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <img src={kingFishLogo} className="w-6 h-6 object-contain" alt="" />
              <h2 className="text-xl font-bold uppercase tracking-tighter">
                {type === 'sellers' ? "Corporate Chamber" : "Consumer Chamber"}
              </h2>
            </div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              Vantage Secure Environment | Session ID: VT-{Math.floor(Math.random() * 90000 + 10000)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {participants.map((p) => (
              <div key={p.id} className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800 overflow-hidden">
                <img src={p.avatar} className="w-full h-full object-cover" alt="" />
              </div>
            ))}
          </div>
          <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[8px] font-black uppercase flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Synchronized
          </div>
        </div>
      </div>

      {/* Main Boardroom Area */}
      <div className="flex-1 relative mb-8 min-h-[400px]">
        {/* Background Visuals */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
           <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute top-10 left-10 opacity-20 ${type === 'sellers' ? 'text-primary' : 'text-secondary'}`}
          >
            <Coins className="w-12 h-12" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className={`absolute bottom-10 right-10 opacity-20 ${type === 'buyers' ? 'text-secondary' : 'text-primary'}`}
          >
            <Coins className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Participant Layout */}
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {participants.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="relative group">
                <div className={`absolute inset-0 blur-xl rounded-full scale-125 ${p.isUser ? (type === 'sellers' ? 'bg-primary/20' : 'bg-secondary/20') : 'bg-zinc-500/20'}`} />
                
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden border-2 border-white/10 glass-panel">
                  <img src={p.avatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={p.name} />
                  
                  <div className="absolute bottom-4 inset-x-4 h-24 bg-black/80 backdrop-blur-md border border-white/20 rounded-xl p-3 flex flex-col justify-center items-center text-center">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-primary/20 border border-primary/30 text-[6px] font-black uppercase text-primary">
                      Digital Board
                    </div>
                    <AnimatePresence mode="wait">
                      {p.text ? (
                        <motion.p 
                          key={p.text}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[10px] font-medium leading-tight text-white"
                        >
                          {p.text}
                        </motion.p>
                      ) : (
                        <p className="text-[10px] text-zinc-500 italic">Waiting for input...</p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{p.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Input Control */}
      <div className="glass-panel p-6 rounded-3xl border-white/10 relative overflow-hidden">
        <div className={`absolute top-0 left-0 h-1 transition-all duration-500 w-full opacity-50 ${themeColor}`} />
        
        <form onSubmit={handleSendMessage} className="flex gap-4 items-end">
          <div className="flex-1 space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">
              Command Input Line
            </label>
            <div className="relative">
              <Input 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type strategic parameters..."
                className={`h-14 bg-white/5 border-white/10 pr-12 text-sm ${type === 'sellers' ? 'focus:border-primary/50' : 'focus:border-secondary/50'}`}
              />
              <MessageSquare className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            </div>
          </div>
          <Button 
            type="submit"
            className={`h-14 px-8 hover:brightness-110 text-black font-black uppercase tracking-tighter ${themeColor}`}
          >
            Broadcast
            <Send className="ml-2 w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};