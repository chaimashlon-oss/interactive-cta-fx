import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClientAuth } from '../../hooks/use-client-auth';
import { savePost, getUserPosts, deletePost, getCoinSettings, CoinSettings } from '../../lib/db';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  ImagePlus, 
  LayoutGrid, 
  LogOut, 
  Trash2, 
  User, 
  Loader2, 
  ShieldCheck, 
  DollarSign, 
  Ban, 
  Coins, 
  Wallet as WalletIcon, 
  TrendingUp, 
  Zap, 
  Users, 
  Crown 
} from 'lucide-react';
import { toast } from 'sonner';
import { EscrowChat } from './EscrowChat';
import { CommunityChat } from '../CommunityChat';
import { motion } from 'framer-motion';

const ClientDashboard = () => {
  const { user, logout, loading: authLoading, payFine } = useClientAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [coinSettings, setCoinSettings] = useState<CoinSettings | null>(null);
  const navigate = useNavigate();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchSettings = async () => {
      const settings = await getCoinSettings();
      setCoinSettings(settings);
    };
    fetchSettings();
  }, []);

  useEffect(() => {
    if (user) {
      fetchUserPosts();
    }
  }, [user]);

  const fetchUserPosts = async () => {
    if (!user) return;
    setIsLoadingPosts(true);
    const userPosts = await getUserPosts(user.id);
    setPosts(userPosts.sort((a, b) => b.createdAt - a.createdAt));
    setIsLoadingPosts(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !image || !title) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        
        const newPost = {
          id: crypto.randomUUID(),
          userId: user.id,
          username: user.username,
          title,
          description,
          imageUrl: base64String,
          createdAt: Date.now(),
        };

        await savePost(newPost);
        toast.success('Post created successfully!');
        
        setTitle('');
        setDescription('');
        setImage(null);
        setImagePreview(null);
        
        fetchUserPosts();
        setIsUploading(false);
      };
      reader.readAsDataURL(image);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to create post');
      setIsUploading(false);
    }
  };

  const handleDelete = async (postId: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await deletePost(postId);
      toast.success('Post deleted');
      fetchUserPosts();
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl font-bold text-glow">Welcome, {user.fullName}</h1>
            <p className="text-white/40">Manage your profile and secure your deals.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => navigate('/')} className="border-white/10 text-white/60 hover:text-white">
              View Site
            </Button>
            <Button variant="destructive" onClick={logout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="posts" className="space-y-6">
          <TabsList className="bg-black/40 border border-white/10 p-1">
            <TabsTrigger value="posts" className="gap-2">
              <LayoutGrid className="w-4 h-4" />
              My Posts
            </TabsTrigger>
            <TabsTrigger value="escrow" className="gap-2">
              <ShieldCheck className="w-4 h-4" />
              Escrow & Chat
            </TabsTrigger>
            <TabsTrigger value="community" className="gap-2">
              <Users className="w-4 h-4" />
              Community
            </TabsTrigger>
            <TabsTrigger value="wallet" className="gap-2">
              <WalletIcon className="w-4 h-4" />
              Wallet
            </TabsTrigger>
            <TabsTrigger value="upload" className="gap-2">
              <ImagePlus className="w-4 h-4" />
              New Upload
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-6">
            {user.isBanned && (
              <Card className="border-red-500/50 bg-red-500/10 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Ban className="w-8 h-8 text-red-500" />
                    <div>
                      <h3 className="text-lg font-bold text-red-500">Account Banned</h3>
                      <p className="text-sm text-red-400/80">Strike count: {user.strikes}. You must pay a fine to unlock your account.</p>
                    </div>
                  </div>
                  <Button onClick={payFine} variant="destructive" className="bg-red-500 hover:bg-red-600">
                    Pay ${user.strikes * 100} Fine
                  </Button>
                </div>
              </Card>
            )}
            {isLoadingPosts ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            ) : posts.length > 0 ? (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {posts.map((post) => (
                   <Card key={post.id} className="border-white/5 bg-zinc-900/50 overflow-hidden group">
                     <div className="aspect-square relative overflow-hidden">
                       <img
                         src={post.imageUrl}
                         alt={post.title}
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                       />
                       <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                         <Button
                           variant="destructive"
                           size="icon"
                           onClick={() => handleDelete(post.id)}
                         >
                           <Trash2 className="w-4 h-4" />
                         </Button>
                       </div>
                     </div>
                     <CardHeader className="p-4">
                       <CardTitle className="text-base font-bold truncate">{post.title}</CardTitle>
                       <CardDescription className="text-xs line-clamp-2">
                         {post.description}
                       </CardDescription>
                     </CardHeader>
                   </Card>
                 ))}
               </div>
             ) : (
               <Card className="border-dashed border-white/10 bg-transparent py-20">
                 <div className="text-center space-y-4">
                   <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-2">
                     <LayoutGrid className="w-8 h-8 text-white/20" />
                   </div>
                   <h3 className="text-xl font-bold">No posts yet</h3>
                   <p className="text-white/40 max-w-sm mx-auto">
                     Start by uploading your first image to showcase on the community feed.
                   </p>
                 </div>
               </Card>
            )}
          </TabsContent>

          <TabsContent value="escrow">
            <EscrowChat />
          </TabsContent>

          <TabsContent value="community" className="h-[600px]">
             <CommunityChat />
          </TabsContent>

          <TabsContent value="wallet" className="space-y-6">
             <div className="grid md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 border-white/10 bg-black/60 backdrop-blur-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                      <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coin-3d-icon-8c88ae13-1782036019715.webp" className="w-64 h-64" />
                   </div>
                   <CardHeader>
                      <CardTitle className="text-2xl font-bold flex items-center gap-3 text-white">
                         <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/vantage-coin-3d-icon-8c88ae13-1782036019715.webp" className="w-10 h-10" />
                         Vantage Wallet
                      </CardTitle>
                      <CardDescription>Your secure digital assets and coin holdings.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-8 relative z-10">
                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-xs text-white/40 uppercase font-bold tracking-widest mb-2">Vantage Coin Balance</p>
                            <div className="flex items-end gap-2">
                                <h3 className="text-4xl font-bold text-primary">{user.vantageBalance || 0}</h3>
                                <p className="text-sm text-white/60 mb-1.5 font-bold">VC</p>
                             </div>
                             <p className="text-sm text-green-400 mt-2 font-medium">~ ${((user.vantageBalance || 0) * (coinSettings?.coinValue || 0.6)).toFixed(2)} USD</p>
                         </div>
                         <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-xs text-white/40 uppercase font-bold tracking-widest mb-2">Cash Balance</p>
                            <div className="flex items-end gap-2">
                               <h3 className="text-4xl font-bold text-white">${user.balance?.toFixed(2) || '0.00'}</h3>
                               <p className="text-sm text-white/60 mb-1.5 font-bold">USD</p>
                            </div>
                            <p className="text-xs text-white/30 mt-2">Available for withdrawal</p>
                         </div>
                      </div>

                      <div className="space-y-4">
                         <h4 className="text-sm font-bold uppercase tracking-widest text-white/40">Quick Actions</h4>
                         <div className="flex gap-3">
                            <Button className="flex-1 bg-white text-black hover:bg-white/90 font-bold h-12 rounded-xl">
                               Buy Vantage Coins
                            </Button>
                            <Button variant="outline" className="flex-1 border-white/10 text-white hover:bg-white/5 font-bold h-12 rounded-xl">
                               Send / Transfer
                            </Button>
                         </div>
                      </div>
                   </CardContent>
                </Card>

                <Card className="border-white/10 bg-black/60 backdrop-blur-xl">
                   <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2 text-white">
                         <TrendingUp className="w-5 h-5 text-primary" />
                         Market Insights
                      </CardTitle>
                   </CardHeader>
                   <CardContent className="space-y-6">
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <span className="text-sm text-white/60">Current Price</span>
                            <span className="text-sm font-bold text-primary">${coinSettings?.coinValue.toFixed(2)} USD</span>
                         </div>
                         <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <span className="text-sm text-white/60">Market Cap</span>
                            <span className="text-sm font-bold">${((coinSettings?.coinValue || 0) * (coinSettings?.totalSupply || 0)).toLocaleString()}</span>
                         </div>
                         <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <span className="text-sm text-white/60">Circulating Supply</span>
                            <span className="text-sm font-bold">{coinSettings?.totalSupply.toLocaleString()} VC</span>
                         </div>
                      </div>

                      <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                         <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-primary/20 rounded-lg">
                               <Zap className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-sm font-bold text-primary">Stability Protocol</span>
                         </div>
                         <p className="text-[10px] text-primary/70 leading-relaxed">
                            The Vantage Coin price is currently pegged to a fixed value for early adopters. 
                            Market fluctuations are suppressed by the HQ Stability Protocol.
                         </p>
                      </div>
                   </CardContent>
                </Card>
             </div>

             <Card className="border-white/10 bg-black/60 backdrop-blur-xl">
                <CardHeader>
                   <CardTitle className="text-lg flex items-center gap-2 text-white">
                      <ShieldCheck className="w-5 h-5 text-green-400" />
                      Transaction History
                   </CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="text-center py-12 text-white/20">
                      <p className="text-sm">No recent wallet activity.</p>
                   </div>
                </CardContent>
             </Card>
          </TabsContent>

          <TabsContent value="upload">
            <Card className="border-white/10 bg-black/60 backdrop-blur-xl max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Create New Post</CardTitle>
                <CardDescription>Upload an image and add a description for the community feed.</CardDescription>
              </CardHeader>
              <form onSubmit={handleUpload}>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label>Content Image</Label>
                    <div className="relative aspect-video rounded-lg border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center overflow-hidden transition-colors hover:bg-white/10">
                      {imagePreview ? (
                        <>
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => { setImage(null); setImagePreview(null); }}
                            className="absolute top-4 right-4 bg-black/60 p-2 rounded-full hover:bg-black transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <ImagePlus className="w-12 h-12 text-white/20 mb-2" />
                          <p className="text-sm text-white/40">Click to upload image</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            required
                          />
                        </>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="Give your post a title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      className="bg-white/5 border-white/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Tell us about this content..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-white/5 border-white/10 min-h-[120px]"
                    />
                  </div>
                </CardContent>
                <CardHeader>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12"
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      'Publish Post'
                    )}
                  </Button>
                </CardHeader>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card className="border-white/10 bg-black/60 backdrop-blur-xl max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Manage your account details and appearance.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                      <User className="w-12 h-12 text-primary" />
                    </div>
                    {user.isVerified && (
                      <div className="absolute -bottom-1 -right-1 bg-zinc-950 p-1 rounded-full">
                        <div className="bg-primary p-1 rounded-full shadow-lg shadow-primary/40">
                          <Crown className="w-4 h-4 text-black" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">{user.fullName}</h3>
                    <p className="text-white/40 text-sm">@{user.username}</p>
                    {user.isVerified && (
                       <p className="text-[10px] text-primary font-bold uppercase tracking-tighter">Verified Royal Vendor</p>
                    )}
                    <div className="flex gap-2 mt-2">
                      {user.isEnterprise && (
                        <span className="bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">Enterprise</span>
                      )}
                      <span className="bg-white/10 text-white/60 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">{user.role}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-white/5 space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Balance</p>
                      <p className="text-xl font-bold text-primary flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {user.balance?.toFixed(2) || '0.00'}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Strikes</p>
                      <p className={`text-sm font-bold ${user.strikes > 0 ? 'text-red-500' : 'text-white/60'}`}>
                        {user.strikes} / 3
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Total Posts</p>
                      <p className="text-sm font-medium">{posts.length}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Status</p>
                      <p className={`text-sm font-bold uppercase ${user.isBanned ? 'text-red-500' : 'text-green-500'}`}>
                        {user.isBanned ? 'Banned' : 'Active'}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClientDashboard;
