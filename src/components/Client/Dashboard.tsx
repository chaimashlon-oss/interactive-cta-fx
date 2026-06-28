import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  History, 
  Settings, 
  Shield, 
  Wallet, 
  MessageSquare, 
  HelpCircle, 
  Coins, 
  Crown,
  PlusCircle,
  Trash2,
  ImagePlus,
  Loader2,
  Package,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Lock,
  CheckCircle2,
  LogOut
} from 'lucide-react';
import { 
  savePost, 
  getUserPosts, 
  deletePost, 
  getCoinSettings, 
  CoinSettings,
  updateWallet,
  saveUser,
  getUserById
} from '../../lib/db';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const VerifiedBadge = () => (
  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-wider ml-2">
    <Crown className="w-3 h-3 text-yellow-500" />
    Official
  </div>
);

const UserStats = () => {
  const { user } = useAuth();
  const [coinSettings, setCoinSettings] = useState<CoinSettings | null>(null);

  useEffect(() => {
    getCoinSettings().then(setCoinSettings);
  }, []);

  if (!user) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <span className="text-sm text-zinc-400">Available Balance</span>
        </div>
        <p className="text-2xl font-bold">${user.balance.toLocaleString()}</p>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Coins className="w-5 h-5 text-blue-500" />
          </div>
          <span className="text-sm text-zinc-400">Vantage Coins</span>
        </div>
        <div className="flex items-end gap-2">
          <p className="text-2xl font-bold">V {(user.vantageBalance || 0).toLocaleString()}</p>
          <p className="text-xs text-zinc-500 pb-1">≈ ${((user.vantageBalance || 0) * (coinSettings?.coinValue || 0.6)).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Shield className="w-5 h-5 text-purple-500" />
          </div>
          <span className="text-sm text-zinc-400">Account Status</span>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-xl font-bold text-green-500">Active</p>
          {user?.isVerified && <VerifiedBadge />}
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <ShoppingBag className="w-5 h-5 text-orange-500" />
          </div>
          <span className="text-sm text-zinc-400">{user.role === 'vendor' ? 'Total Listings' : 'Active Orders'}</span>
        </div>
        <p className="text-2xl font-bold">0</p>
      </div>
    </div>
  );
};

const StoreManager = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  const fetchPosts = async () => {
    if (!user) return;
    const items = await getUserPosts(user.id);
    setPosts(items);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !imagePreview || !title || !price) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsUploading(true);
    try {
      await savePost({
        id: crypto.randomUUID(),
        userId: user.id,
        username: user.username,
        title,
        description,
        imageUrl: imagePreview,
        createdAt: Date.now(),
      });
      toast.success('Listing published to marketplace!');
      setTitle('');
      setPrice('');
      setDescription('');
      setImage(null);
      setImagePreview(null);
      fetchPosts();
    } catch (err) {
      toast.error('Failed to save listing');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this listing?')) {
      await deletePost(id);
      toast.success('Listing removed');
      fetchPosts();
    }
  };

  return (
    <div className="space-y-8">
      <Card className="border-white/5 bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-white">Create New Listing</CardTitle>
          <CardDescription>Published listings will appear on the global marketplace.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative aspect-video rounded-xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center overflow-hidden hover:bg-white/10 transition-colors">
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                    <button type="button" onClick={() => setImagePreview(null)} className="absolute top-2 right-2 p-2 bg-black/60 rounded-full"><Trash2 className="w-4 h-4 text-white" /></button>
                  </>
                ) : (
                  <>
                    <ImagePlus className="w-8 h-8 text-white/20 mb-2" />
                    <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Upload Asset Image</p>
                    <input type="file" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                  </>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-400">Title</Label>
                <Input value={title} onChange={e => setTitle(e.target.value)} className="bg-black/50 border-white/10" placeholder="e.g. Rare Luxury Watch" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400">Price (USD)</Label>
                <Input value={price} onChange={e => setPrice(e.target.value)} className="bg-black/50 border-white/10" placeholder="e.g. 5,000" />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400">Description</Label>
                <Textarea value={description} onChange={e => setDescription(e.target.value)} className="bg-black/50 border-white/10 min-h-[100px]" placeholder="Detailed description of the asset..." />
              </div>
              <Button type="submit" disabled={isUploading} className="w-full bg-primary hover:bg-primary/90 text-black font-black h-12 rounded-xl">
                {isUploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <PlusCircle className="w-4 h-4 mr-2" />}
                Publish Listing
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {posts.map(post => (
          <Card key={post.id} className="border-white/5 bg-zinc-900/50 overflow-hidden group">
            <div className="aspect-square relative overflow-hidden">
              <img src={post.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button variant="destructive" size="icon" onClick={() => handleDelete(post.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-bold truncate text-white">{post.title}</CardTitle>
              <CardDescription className="text-xs line-clamp-1">{post.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

const WalletManager = () => {
  const { user, refreshUser } = useAuth();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = async (type: 'deposit' | 'withdraw') => {
    if (!user || !amount || isNaN(Number(amount))) return;
    
    const val = Number(amount);
    if (val <= 0) return;
    if (type === 'withdraw' && user.balance < val) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    const newBalance = type === 'deposit' ? user.balance + val : user.balance - val;
    
    await updateWallet(user.id, { balance: newBalance });
    await refreshUser();
    setIsProcessing(false);
    setAmount('');
    toast.success(`${type === 'deposit' ? 'Deposit' : 'Withdrawal'} of $${val} successful`);
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-zinc-900/50 border-white/5 overflow-hidden relative">
          <CardHeader>
            <CardTitle>Cash Wallet</CardTitle>
            <CardDescription>Manage your USD holdings for marketplace deals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
              <p className="text-xs text-zinc-500 uppercase font-black tracking-widest mb-2">Available USD</p>
              <h3 className="text-5xl font-black">${user.balance.toLocaleString()}</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Amount (USD)</Label>
                <Input 
                  type="number" 
                  value={amount} 
                  onChange={e => setAmount(e.target.value)} 
                  className="bg-black/50 border-white/10 h-12 text-lg" 
                  placeholder="0.00" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  onClick={() => handleAction('deposit')} 
                  disabled={isProcessing}
                  className="bg-white text-black hover:bg-zinc-200 h-12 font-bold rounded-xl"
                >
                  <ArrowDownLeft className="w-4 h-4 mr-2" /> Deposit
                </Button>
                <Button 
                  onClick={() => handleAction('withdraw')} 
                  variant="outline"
                  disabled={isProcessing}
                  className="border-white/10 hover:bg-white/5 h-12 font-bold rounded-xl"
                >
                  <ArrowUpRight className="w-4 h-4 mr-2" /> Withdraw
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/50 border-white/5 overflow-hidden relative border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-2">
              Vantage Coin
            </CardTitle>
            <CardDescription>Elite currency for high-value transactions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-8 bg-primary/5 rounded-3xl border border-primary/20 text-center">
              <p className="text-xs text-primary/60 uppercase font-black tracking-widest mb-2">Vantage Balance</p>
              <h3 className="text-5xl font-black text-primary italic">V {(user.vantageBalance || 0).toLocaleString()}</h3>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const SettingsManager = () => {
  const { user, refreshUser } = useAuth();
  const [is2FALoading, setIs2FALoading] = useState(false);

  const toggle2FA = async () => {
    if (!user) return;
    setIs2FALoading(true);

    const dbUser = await getUserById(user.id);
    if (dbUser) {
      dbUser.is2FAEnabled = !dbUser.is2FAEnabled;
      await saveUser(dbUser);

      const users = JSON.parse(localStorage.getItem('client_users') || '[]');
      const idx = users.findIndex((u: any) => u.id === user.id);
      if (idx > -1) {
        users[idx].is2FAEnabled = dbUser.is2FAEnabled;
        localStorage.setItem('client_users', JSON.stringify(users));
      }

      await refreshUser();
      toast.success(`Two-Factor Authentication ${dbUser.is2FAEnabled ? 'enabled' : 'disabled'}`);
    }

    setIs2FALoading(false);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="bg-zinc-900/50 border-white/5">
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>Protect your account and your digital assets.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${user.is2FAEnabled ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary'}`}>
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Two-Factor Authentication</h4>
                <p className="text-sm text-zinc-500">Adds an extra layer of security to your account login.</p>
              </div>
            </div>
            <Button 
              onClick={toggle2FA} 
              disabled={is2FALoading}
              variant={user.is2FAEnabled ? "outline" : "default"}
            >
              {is2FALoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (user.is2FAEnabled ? 'Disable 2FA' : 'Enable 2FA')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export const ClientPortal = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/portal' },
    ...(user?.role === 'vendor' ? [
      { icon: Package, label: 'My Store', path: '/portal/store' },
    ] : [
      { icon: ShoppingBag, label: 'Marketplace', path: '/portal/market' },
    ]),
    { icon: MessageSquare, label: 'Community', path: '/chat' },
    { icon: HelpCircle, label: 'Help & Support', path: '/help' },
    { icon: Wallet, label: 'Wallet', path: '/portal/wallet' },
    { icon: Settings, label: 'Settings', path: '/portal/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-6 hidden lg:flex flex-col">
        <div className="mb-10">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-black text-black italic transition-transform group-hover:scale-110">V</div>
            <span className="font-bold tracking-tighter text-xl text-white">VANTAGE.SO</span>
          </Link>
          <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mt-1 ml-10">Global P2P</div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                location.pathname === item.path
                  ? 'bg-primary text-black font-bold shadow-[0_0_20px_rgba(var(--primary),0.3)]'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-white/5">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-bold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-white">
              {location.pathname === '/portal' ? `HI, ${user?.fullName?.toUpperCase()}` : 
               location.pathname === '/portal/store' ? 'STORE MANAGEMENT' :
               location.pathname === '/portal/wallet' ? 'VANTAGE WALLET' : 'PORTAL'}
            </h1>
            <p className="text-zinc-500 font-medium mt-1">
              {location.pathname === '/portal' ? 'Ready to secure your next major deal?' : 
               location.pathname === '/portal/store' ? 'Manage your listings and reach global buyers.' :
               'Global Enterprise Infrastructure.'}
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-zinc-900/50 p-2 pl-4 rounded-2xl border border-white/5">
            <div className="text-right">
              <p className="text-xs font-black text-white">{user?.username.toUpperCase()}</p>
              <p className="text-[10px] text-primary font-bold uppercase tracking-tighter">{user?.role}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-black italic border border-primary/20">
              {user?.username?.[0].toUpperCase()}
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<UserStats />} />
          <Route path="/store" element={<StoreManager />} />
          <Route path="/wallet" element={<WalletManager />} />
          <Route path="/market" element={<div className="p-8 text-center text-zinc-500 border border-dashed border-white/10 rounded-2xl">Marketplace exploration coming soon...</div>} />
          <Route path="/settings" element={<SettingsManager />} />
        </Routes>
      </main>
    </div>
  );
};
