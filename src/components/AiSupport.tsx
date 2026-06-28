import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Send,
  Loader2,
  LifeBuoy,
  ShieldCheck,
  Crown,
  Users as UsersIcon,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useClientAuth } from '@/hooks/use-client-auth';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
}

const KingAngelBadge = () => (
  <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black px-2 py-0.5 rounded-full border border-white/20 shadow-[0_0_15px_rgba(251,191,36,0.5)]">
    <Crown className="w-3 h-3 fill-current" />
    <span className="text-[9px] font-black uppercase tracking-tighter">King Angel</span>
    <div className="w-1 h-1 bg-black rounded-full mx-0.5" />
    <span className="text-[9px] font-black uppercase tracking-tighter">Kalkun</span>
  </div>
);

const FollowerBadge = ({ count }: { count: number }) => (
  <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold bg-white/5 px-2 py-0.5 rounded-md border border-white/5">
    <UsersIcon className="w-3 h-3" />
    <span>{(count / 1000).toFixed(0)}K</span>
  </div>
);

export const AiSupport = () => {
  const { user } = useClientAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'ai',
      content: "Hello! I am your 24/7 Vantage Emergency Assistant. I have strategic oversight over all platform operations. How can I assist you with technical or payment issues today?",
      timestamp: Date.now()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // AI logic (mocked first responder)
    setTimeout(() => {
      let response = "Acknowledged. Vantage HQ has been alerted. ";
      
      const lower = inputMessage.toLowerCase();
      if (lower.includes('payment') || lower.includes('escrow')) {
        response += "Your funds are securely held in the Vantage Escrow Protocol. They will only be released upon mutual confirmation or HQ arbitration.";
      } else if (lower.includes('tech') || lower.includes('bug') || lower.includes('error')) {
        response += "Technical diagnostics initiated. Please maintain this session while we verify system integrity.";
      } else if (lower.includes('dispute') || lower.includes('refund')) {
        response += "Dispute protocol activated. A King Angel verified arbitrator will join shortly if the automated resolution fails.";
      } else {
        response += "I am processing your inquiry within the global Vantage framework. How else can I serve you?";
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: response,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-200px)] flex flex-col pt-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <LifeBuoy className="w-8 h-8 text-primary" />
            EMERGENCY AI SUPPORT
          </h1>
          <p className="text-zinc-500 font-medium mt-1">Direct line to Vantage Official HQ Oversight.</p>
        </div>
        <div className="flex items-center gap-3 bg-zinc-900/50 p-3 rounded-2xl border border-white/5">
           <div className="text-right">
              <p className="text-[10px] font-black text-primary uppercase tracking-widest">Vantage Official</p>
              <div className="flex items-center gap-2 mt-1">
                <KingAngelBadge />
                <FollowerBadge count={500000} />
              </div>
           </div>
           <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-xl italic">
              V
           </div>
        </div>
      </div>

      <Card className="flex-1 border-white/10 bg-black/60 backdrop-blur-xl flex flex-col overflow-hidden shadow-2xl">
        <CardHeader className="border-b border-white/5 py-4 bg-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">System Online | 24/7 Monitoring</span>
            </div>
            <ShieldCheck className="w-4 h-4 text-primary opacity-50" />
          </div>
        </CardHeader>

        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary text-black font-bold shadow-lg shadow-primary/10 rounded-tr-none' 
                      : 'bg-white/5 border border-white/10 text-white rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-zinc-600 mt-1 font-mono">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4">
                  <Loader2 className="w-4 h-4 animate-spin opacity-50" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 bg-white/5 border-t border-white/5">
          <form onSubmit={handleSendMessage} className="flex gap-4">
            <Input 
              placeholder="Report emergency or request technical oversight..." 
              className="bg-black/40 border-white/10 h-14 text-lg pr-12 focus:border-primary/50"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isTyping}
            />
            <Button type="submit" size="icon" className="h-14 w-14 bg-primary text-black" disabled={isTyping}>
              <Send className="w-6 h-6" />
            </Button>
          </form>
          <div className="mt-4 flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-zinc-600">
             <AlertCircle className="w-3 h-3 text-red-500" />
             Emergency protocol active. All interactions are logged by Vantage HQ.
          </div>
        </div>
      </Card>
    </div>
  );
};
