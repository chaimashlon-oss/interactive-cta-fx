import React, { useEffect, useState, useCallback } from 'react';
import { getPosts, savePost } from '../lib/db';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, MoreHorizontal, Sparkles, User } from 'lucide-react';
import { toast } from 'sonner';

interface Post {
  id: string;
  userId: string;
  username: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: number;
}

export const UserFeed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [showHeart, setShowHeart] = useState<{ id: string; x: number; y: number } | null>(null);
  const [loading, setLoading] = useState(true);

  const seedSampleData = useCallback(async () => {
    const samplePosts: Post[] = [
      {
        id: 'sample-1',
        userId: 'vantage-admin',
        username: 'vantage_official',
        title: 'Elevating the Standard',
        description: 'Redefining luxury lifestyle through cinematic storytelling. Join us in the pursuit of perfection.',
        imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/sample-post-1-f226017d-1781962877306.webp',
        createdAt: Date.now() - 10000000,
      },
      {
        id: 'sample-2',
        userId: 'vantage-admin',
        username: 'velocity_luxury',
        title: 'Midnight Velocity',
        description: 'Where precision meets performance in the heart of the city lights.',
        imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/sample-post-2-eab034a1-1781962876967.webp',
        createdAt: Date.now() - 20000000,
      },
      {
        id: 'sample-3',
        userId: 'vantage-admin',
        username: 'urban_majesty',
        title: 'The Penthouse View',
        description: 'Luxury is not a place, it is a perspective. Experience the city like never before.',
        imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/sample-post-3-3307f029-1781962877634.webp',
        createdAt: Date.now() - 30000000,
      }
    ];

    for (const post of samplePosts) {
      await savePost(post);
    }
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      let allPosts = await getPosts();
      
      if (allPosts.length === 0) {
        await seedSampleData();
        allPosts = await getPosts();
      }

      // Sort by latest first
      setPosts(allPosts.sort((a, b) => b.createdAt - a.createdAt));
      setLoading(false);
    };

    fetchPosts();
  }, [seedSampleData]);

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(postId)) {
        next.delete(postId);
      } else {
        next.add(postId);
      }
      return next;
    });
  };

  const handleDoubleTap = (e: React.MouseEvent, postId: string) => {
    toggleLike(postId);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setShowHeart({ id: postId, x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setShowHeart(null), 1000);
  };

  const handleShare = (post: Post) => {
    const text = `Check out "${post.title}" by ${post.username} on Vantage Social!`;
    navigator.clipboard.writeText(text);
    toast.success('Share link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const stories = [
    { username: 'vantage', active: true },
    { username: 'luxury_cars', active: true },
    { username: 'fashion_week', active: true },
    { username: 'interiors', active: false },
    { username: 'travel_elite', active: true },
    { username: 'architecture', active: false },
    { username: 'lifestyle', active: true },
    { username: 'watches', active: true },
    { username: 'jewelry', active: false },
    { username: 'yachts', active: true },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-black">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Community <span className="text-primary text-glow">Feed</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Explore content shared by our elite community members.
            </p>
          </motion.div>
        </div>

        {/* Stories Bar */}
        <div className="mb-12 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {stories.map((story, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className={`w-16 h-16 rounded-full p-[2px] ${story.active ? 'bg-gradient-to-tr from-primary via-accent to-primary animate-gradient' : 'bg-white/10'}`}>
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center p-1">
                  <div className="w-full h-full rounded-full bg-white/5 flex items-center justify-center">
                    <User className="w-6 h-6 text-white/20" />
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-white/60 font-medium truncate w-full text-center">{story.username}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-12">
          {posts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-white/5 bg-zinc-900/50 backdrop-blur-sm overflow-hidden hover:border-primary/20 transition-colors shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between p-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary uppercase font-bold">
                        {post.username.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-sm font-bold text-white leading-tight">
                        {post.username}
                      </CardTitle>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-white/40 hover:text-white">
                    <MoreHorizontal className="w-5 h-5" />
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div 
                    className="aspect-square sm:aspect-video relative overflow-hidden bg-black/40 cursor-pointer"
                    onDoubleClick={(e) => handleDoubleTap(e, post.id)}
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <AnimatePresence>
                      {showHeart?.id === post.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1.5 }}
                          exit={{ opacity: 0, scale: 2 }}
                          className="absolute text-primary pointer-events-none z-20 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
                          style={{ 
                            left: showHeart.x - 20, 
                            top: showHeart.y - 20 
                          }}
                        >
                          <Heart className="w-10 h-10 fill-current" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-6 mb-4">
                      <button 
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-2 transition-colors group ${likedPosts.has(post.id) ? 'text-primary' : 'text-white/60 hover:text-primary'}`}
                      >
                        <Heart className={`w-6 h-6 group-hover:fill-current transition-all ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                        <span className="text-sm font-medium">Like</span>
                      </button>
                      <button className="flex items-center gap-2 text-white/60 hover:text-primary transition-colors">
                        <MessageCircle className="w-6 h-6" />
                        <span className="text-sm font-medium">Comment</span>
                      </button>
                      <button 
                        onClick={() => handleShare(post)} 
                        className="flex items-center gap-2 text-white/60 hover:text-primary transition-colors ml-auto"
                      >
                        <Share2 className="w-6 h-6" />
                      </button>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{post.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
