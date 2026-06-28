import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  getMessages, 
  saveMessage, 
  getTransactions, 
  saveTransaction, 
  getUsers, 
  EscrowTransaction, 
  Message,
  UserAccount 
} from '../../lib/db';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { 
  Send, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  Zap,
  MessageSquare
} from 'lucide-react';
import { toast } from 'sonner';

export const EscrowChat = () => {
  const { user } = useAuth();
  const [activePartner, setActivePartner] = useState<UserAccount | null>(null);
  const [vendors, setVendors] = useState<UserAccount[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [transactions, setTransactions] = useState<EscrowTransaction[]>([]);
  const [proposedAmount, setProposedAmount] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadData = async () => {
      const allUsers = await getUsers();
      setVendors(allUsers.filter(u => u.role === 'vendor' && u.id !== user?.id));
      
      const allTxs = await getTransactions();
      setTransactions(allTxs.filter(tx => tx.buyerId === user?.id || tx.vendorId === user?.id));
    };
    loadData();
  }, [user]);

  useEffect(() => {
    if (activePartner && user) {
      const loadMessages = async () => {
        const msgs = await getMessages(user.id, activePartner.id);
        setMessages(msgs);
      };
      loadMessages();
      const interval = setInterval(loadMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [activePartner, user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !activePartner || !user) return;
    
    const msg: Message = {
      id: crypto.randomUUID(),
      senderId: user.id,
      receiverId: activePartner.id,
      content: newMessage,
      timestamp: Date.now(),
      isRead: false
    };

    await saveMessage(msg);
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  const createDeal = async (option: 'escrow' | 'direct') => {
    if (!proposedAmount || !activePartner || !user) return;
    const amount = parseFloat(proposedAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Invalid amount');
      return;
    }

    if (user.balance < amount) {
      toast.error('Insufficient balance');
      return;
    }

    const isEnterprise = user.isEnterprise;
    const isOptionA = option === 'direct' && isEnterprise;
    const isOptionB = option === 'escrow' && isEnterprise;
    
    let commissionRate = 0.25; // Default 25%
    if (isOptionB) commissionRate = 0.15; // Discounted 15% for Enterprise B
    if (isOptionA) commissionRate = 0; // 0% for Enterprise A

    const tx: EscrowTransaction = {
      id: crypto.randomUUID(),
      buyerId: user.id,
      vendorId: activePartner.id,
      amount,
      status: isOptionA ? 'released' : 'held',
      commissionRate,
      isEnterpriseDirect: isOptionA,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    await saveTransaction(tx);
    setTransactions([tx, ...transactions]);
    
    // Simulate payment deduct
    const updatedUser = { ...user, balance: user.balance - amount };
    // In a real app we'd update DB here
    
    toast.success(isOptionA ? 'Direct transaction completed (0% commission)' : 'Funds secured in Escrow');
    setProposedAmount('');

    // System message
    const sysMsg: Message = {
      id: crypto.randomUUID(),
      senderId: 'system',
      receiverId: activePartner.id,
      content: `DEAL PROPOSAL: ${user.fullName} initiated a deal for $${amount} via ${option.toUpperCase()} logic.`,
      timestamp: Date.now(),
      isRead: false
    };
    await saveMessage(sysMsg);
  };

  const confirmDelivery = async (tx: EscrowTransaction) => {
    if (tx.status !== 'held') return;

    const commission = tx.amount * tx.commissionRate;
    const vendorPayout = tx.amount - commission;

    const updatedTx: EscrowTransaction = {
      ...tx,
      status: 'released',
      updatedAt: Date.now()
    };

    await saveTransaction(updatedTx);
    setTransactions(transactions.map(t => t.id === tx.id ? updatedTx : t));
    
    toast.success(`Funds released! Vendor received $${vendorPayout.toFixed(2)} (Commission: $${commission.toFixed(2)})`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[700px]">
      {/* Sidebar: Partners */}
      <Card className="lg:col-span-4 border-white/10 bg-black/40 backdrop-blur-xl flex flex-col">
        <CardHeader>
          <CardTitle className="text-lg">Conversations</CardTitle>
          <CardDescription>Select a vendor to start a deal</CardDescription>
        </CardHeader>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {vendors.map(vendor => (
              <button
                key={vendor.id}
                onClick={() => setActivePartner(vendor)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activePartner?.id === vendor.id ? 'bg-primary/20 border border-primary/50' : 'hover:bg-white/5 border border-transparent'}`}
              >
                <Avatar>
                  <AvatarFallback className="bg-white/10 text-xs">{vendor.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-bold text-white">{vendor.fullName}</p>
                  <p className="text-[10px] text-white/40">Vendor {vendor.isEnterprise ? '• Enterprise' : ''}</p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Main: Chat & Deals */}
      <div className="lg:col-span-8 grid grid-rows-2 gap-6">
        {/* Chat Area */}
        <Card className="border-white/10 bg-black/40 backdrop-blur-xl flex flex-col row-span-1 overflow-hidden">
          {activePartner ? (
            <>
              <CardHeader className="border-b border-white/10 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary text-black text-[10px] font-bold">{activePartner.username.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-sm">Chatting with {activePartner.fullName}</CardTitle>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-primary" />
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.senderId === user?.id 
                          ? 'bg-primary text-black font-medium rounded-tr-none' 
                          : msg.senderId === 'system' 
                            ? 'bg-zinc-800 text-primary/80 border border-primary/20 italic rounded-none w-full text-center'
                            : 'bg-white/10 text-white rounded-tl-none'
                      }`}>
                        {msg.content}
                        <p className={`text-[8px] mt-1 ${msg.senderId === user?.id ? 'text-black/60' : 'text-white/40'}`}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t border-white/10 flex gap-2">
                <Input 
                  placeholder="Type a message..." 
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                  className="bg-white/5 border-white/10"
                />
                <Button size="icon" onClick={handleSendMessage} className="bg-primary text-black">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-white/20 p-8">
              <MessageSquare className="w-16 h-16 mb-4 opacity-10" />
              <p>Select a partner to start a secure conversation</p>
            </div>
          )}
        </Card>

        {/* Transaction Area */}
        <Card className="border-white/10 bg-black/40 backdrop-blur-xl flex flex-col row-span-1 overflow-hidden">
          <Tabs defaultValue="propose" className="h-full flex flex-col">
            <TabsList className="bg-black/40 border-b border-white/10 rounded-none h-12">
              <TabsTrigger value="propose" className="flex-1">Propose Deal</TabsTrigger>
              <TabsTrigger value="history" className="flex-1">Transaction History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="propose" className="flex-1 p-6">
              {activePartner ? (
                <div className="max-w-md mx-auto space-y-6">
                  <div className="text-center">
                    <DollarSign className="w-12 h-12 text-primary mx-auto mb-2" />
                    <h3 className="text-xl font-bold">Secure Escrow Payment</h3>
                    <p className="text-white/40 text-sm">Initiate a transaction with {activePartner.fullName}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Amount (USD)</label>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={proposedAmount}
                        onChange={e => setProposedAmount(e.target.value)}
                        className="text-2xl h-14 text-center font-bold bg-white/5 border-white/10"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 pt-2">
                      {user?.isEnterprise ? (
                        <>
                          <Button 
                            onClick={() => createDeal('direct')}
                            className="h-12 bg-white text-black hover:bg-white/90 font-bold gap-2"
                          >
                            <Zap className="w-4 h-4" />
                            Option A: Direct Checkout (0% Commission)
                          </Button>
                          <Button 
                            onClick={() => createDeal('escrow')}
                            variant="outline"
                            className="h-12 border-primary/50 text-primary hover:bg-primary/10 font-bold gap-2"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Option B: Internal Escrow (15% Commission)
                          </Button>
                        </>
                      ) : (
                        <Button 
                          onClick={() => createDeal('escrow')}
                          className="h-12 bg-primary text-black hover:bg-primary/90 font-bold gap-2"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          Start Secure Escrow Deal (25% Commission)
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-white/20">
                  <AlertCircle className="w-12 h-12 mb-4 opacity-10" />
                  <p>Select a partner first</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="history" className="flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {transactions.length === 0 ? (
                    <div className="text-center py-20 text-white/20">
                      <Clock className="w-12 h-12 mx-auto mb-2 opacity-10" />
                      <p>No transactions found</p>
                    </div>
                  ) : (
                    transactions.map(tx => (
                      <div key={tx.id} className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${tx.status === 'released' ? 'bg-green-500/20 text-green-500' : 'bg-primary/20 text-primary animate-pulse'}`}>
                            {tx.status === 'released' ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="text-sm font-bold">${tx.amount.toFixed(2)}</p>
                            <p className="text-[10px] text-white/40 uppercase tracking-widest">
                              {tx.isEnterpriseDirect ? 'Direct Transfer' : 'Escrow Protection'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          {tx.status === 'held' && tx.buyerId === user?.id && (
                            <Button size="sm" onClick={() => confirmDelivery(tx)} className="bg-green-500 hover:bg-green-600 text-white text-xs h-8">
                              Confirm Delivery
                            </Button>
                          )}
                          <p className={`text-[10px] font-bold uppercase ${tx.status === 'released' ? 'text-green-500' : 'text-primary'}`}>
                            {tx.status}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};
