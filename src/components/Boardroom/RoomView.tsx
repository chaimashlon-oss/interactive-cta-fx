import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, Bot, MessageSquare, Crown, Zap, Circle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getBoardroomMessages, saveBoardroomMessage, BoardroomMessage } from '../../lib/db';
import { toast } from 'sonner';

interface RoomViewProps {
  roomId: 'sellers' | 'buyers';
  onBack: () => void;
}

const ROBOTIC_AVATARS = [
  { id: '1', color: 'primary', icon: Bot },
  { id: '2', color: 'blue-500', icon: Bot },
  { id: '3', color: 'purple-500', icon: Bot },
  { id: '4', color: 'emerald-500', icon: Bot },
  { id: '5', color: 'orange-500', icon: Bot },
  { id: '6', color: 'pink-500', icon: Bot },
];

export const RoomView = ({ roomId, onBack }: RoomViewProps) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<BoardroomMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadMessages = async () => {
    const msgs = await getBoardroomMessages(roomId);
    setMessages(msgs);
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    
    // Sync across tabs
    const handleStorageChange = (e: StorageEvent) => {
      loadMessages();
    };
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !user) return;

    const newMessage: BoardroomMessage = {
      id: crypto.randomUUID(),
      roomId,
      userId: user.id,
      username: user.username,
      content: inputValue,
      timestamp: Date.now(),
    };

    await saveBoardroomMessage(newMessage);
    setInputValue('');
    loadMessages();
  };

  const getAvatarForUser = (userId: string) => {
    // Deterministic avatar based on userId
    const index = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % ROBOTIC_AVATARS.length;
    return ROBOTIC_AVATARS[index];
  };

  return (
    <div className="flex flex-col h-[700px] bg-zinc-950 rounded-[3rem] border border-white/10 overflow-hidden relative shadow-2xl">
      {/* Room Header */}
      <div className={`p-6 border-b border-white/5 flex items-center justify-between bg-gradient-to-r ${roomId === 'sellers' ? 'from-primary/10 to-transparent' : 'from-blue-500/10 to-transparent'}`}>
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
            <ArrowLeft className="w-5 h-5 text-zinc-400" />
          </button>
          <div>
            <h3 className="font-black uppercase tracking-tighter text-xl">
              {roomId === 'sellers' ? "Sellers' Corporate" : "Buyers' Consumer"} Boardroom
            </h3>
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <Circle className="w-2 h-2 fill-green-500 text-green-500 animate-pulse" />
              Secure Digital Text-Board Session
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/crowned-king-fish-king-emblem-515b07b0-1782389875808.webp" 
            className="w-10 h-10 object-contain"
            alt="" 
          />
        </div>
      </div>

      {/* Avatars & Digital Boards Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-12 no-scrollbar bg-[radial-gradient(circle_at_center,rgba(255,184,0,0.05)_0%,transparent_100%)]">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
            <MessageSquare className="w-16 h-16 mb-4" />
            <p className="font-bold uppercase tracking-widest text-xs">No active board submissions</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12">
            {messages.map((msg) => {
              const avatar = getAvatarForUser(msg.userId);
              const isOwn = msg.userId === user?.id;
              
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={`flex items-start gap-8 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Robotic Avatar */}
                  <div className="flex flex-col items-center gap-3">
                    <div className={`w-20 h-20 rounded-3xl bg-zinc-900 border-2 border-${avatar.color} flex items-center justify-center shadow-xl shadow-${avatar.color}/20 relative group`}>
                       <avatar.icon className={`w-10 h-10 text-${avatar.color} group-hover:scale-110 transition-transform`} />
                       {isOwn && <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-zinc-950"><Crown className="w-3 h-3 text-black" /></div>}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{msg.username}</span>
                  </div>

                  {/* Digital Text Board */}
                  <div className={`flex-1 relative max-w-md ${isOwn ? 'text-right' : 'text-left'}`}>
                    <div className={`relative p-8 rounded-[2rem] border bg-zinc-900 shadow-2xl transform transition-all hover:scale-[1.02] ${
                      isOwn 
                        ? 'border-primary/30 bg-gradient-to-br from-zinc-900 to-primary/5' 
                        : 'border-white/10'
                    }`}>
                      {/* Decorative elements for the board */}
                      <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-white/20" />
                      <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-white/20" />
                      
                      <div className="mb-4 flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500">
                        <Zap className="w-2 h-2 text-primary" />
                        Sync Data Feed {new Date(msg.timestamp).toLocaleTimeString()}
                      </div>
                      
                      <p className="text-lg font-medium text-white leading-relaxed italic">
                        "{msg.content}"
                      </p>
                    </div>
                    {/* Perspective shadow/legs for the board holder appearance */}
                    <div className={`mt-2 flex ${isOwn ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                      <div className="w-px h-4 bg-white/20 rotate-[15deg]" />
                      <div className="w-px h-4 bg-white/20 -rotate-[15deg] ml-4" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-6 bg-zinc-950 border-t border-white/5 relative z-10">
        <form onSubmit={handleSendMessage} className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Transmit to ${roomId === 'sellers' ? "Sellers' Corporate" : "Buyers' Consumer"} Digital Board...`}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-16 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-zinc-600 focus:bg-white/[0.08]"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-primary text-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-primary/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Floating Coins Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coins-316f101d-1782389875629.webp" 
          className="absolute top-20 right-10 w-24 h-24 opacity-10 animate-pulse"
          alt="" 
        />
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coins-316f101d-1782389875629.webp" 
          className="absolute bottom-40 left-10 w-16 h-16 opacity-10 animate-float-slow"
          alt="" 
        />
      </div>
    </div>
  );
};
