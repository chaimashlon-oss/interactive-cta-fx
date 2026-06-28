import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ShoppingCart, Star } from 'lucide-react';
import { getPosts } from '../lib/db';

import { useCart } from '../context/CartContext';
interface MediaItem {
  id: string;
  type: 'video' | 'image';
  url: string;
  title: string;
  price: string;
  category: string;
  rating: number;
}

export const MarketplaceFeed = () => {
  const [items, setItems] = React.useState<MediaItem[]>([]);
  const { addToCart, searchQuery } = useCart();

  const defaultMedia: MediaItem[] = [
    { id: '1', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/digital-assets-marketplace-4c3113f9-1782100953838.webp', title: 'Rare Digital Collectible', price: '0.5 ETH', category: 'Digital Assets', rating: 4.9 },
    { id: '2', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/luxury-goods-marketplace-e3821b38-1782100954361.webp', title: 'Cosmic Royal Watch', price: '$12,500', category: 'Luxury Goods', rating: 5.0 },
    { id: '3', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/luxury-penthouse-portfolio-cb9664aa-1782102265315.webp', title: 'Skyline Penthouse NFT', price: '$45,000', category: 'Digital Assets', rating: 5.0 },
    { id: '4', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/luxury-automotive-portfolio-4ac36f52-1782102265394.webp', title: 'Azure GT Collector Edition', price: '$85,000', category: 'Luxury Goods', rating: 4.9 },
    { id: '5', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/professional-services-marketplace-0593f0c0-1782100955127.webp', title: 'Elite Strategy Session', price: '$2,500', category: 'Services', rating: 4.8 },
    { id: '6', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/8a4e1d72-df63-4e99-874a-7229319d00a6/safe-global-trading-escrow-50673fe5-1782100954752.webp', title: 'Domain: zenith.eth', price: '2.5 ETH', category: 'Digital Assets', rating: 4.7 },
  ];

  React.useEffect(() => {
    const fetchAllPosts = async () => {
      try {
        const dbPosts = await getPosts();
        if (dbPosts && dbPosts.length > 0) {
          const mapped: MediaItem[] = dbPosts.map(p => ({
            id: p.id,
            type: 'image',
            url: p.imageUrl,
            title: p.title,
            price: '$999',
            category: 'Marketplace',
            rating: 5.0
          }));
          setItems([...mapped, ...defaultMedia].slice(0, 10));
        } else {
          setItems(defaultMedia);
        }
      } catch (err) {
        console.error("Error fetching posts:", err);
        setItems(defaultMedia);
      }
    };

    fetchAllPosts();
  }, []);

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (item: MediaItem) => {
    addToCart(item);
  };

  return (
    <section id="marketplace" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05)_0,transparent_100%)]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4 border border-primary/20">
            Global Marketplace
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-4 text-white tracking-tighter">ELITE LISTINGS</h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto font-medium">
            Discover high-value assets and services from our elite circle of verified global vendors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl flex flex-col"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute top-3 left-3 flex gap-2">
                <div className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-primary">
                  {item.category}
                </div>
                <div className="px-2 py-0.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/20 text-[10px] font-bold text-primary flex items-center gap-1">
                  <Star className="w-2 h-2 fill-primary" />
                  {item.rating}
                </div>
              </div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <button 
                  className="w-12 h-12 rounded-full bg-primary text-black flex items-center justify-center hover:scale-125 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--primary),0.5)]"
                  onClick={() => handleAddToCart(item)}
                >
                  <ShoppingCart className="w-6 h-6" />
                </button>
                <p className="mt-4 text-[10px] font-bold text-white uppercase tracking-widest px-4 text-center">{item.title}</p>
                <div className="mt-2 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-primary" />
                  <span className="text-[8px] text-white/60 font-medium uppercase tracking-tighter">Escrow Protected</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-0 right-0 px-4 flex items-center justify-between">
                <span className="text-sm font-black text-white">{item.price}</span>
                <div className="flex items-center gap-1">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-[10px] text-white/40 uppercase font-bold">Live</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-zinc-500 text-xl font-medium mb-4 italic">No items found matching your search</p>
            <button onClick={() => window.location.reload()} className="text-primary font-bold hover:underline">Clear Search & Reset</button>
          </div>
        )}
      </div>
    </section>
  );
};
