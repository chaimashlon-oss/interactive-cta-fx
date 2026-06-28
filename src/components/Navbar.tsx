import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, User, ShieldCheck, Search, ShoppingCart, Trash2, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { getSystemSettings } from '../lib/db';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const { totalItems, cart, removeFromCart, clearCart, totalPrice, searchQuery, setSearchQuery } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [boardroomsEnabled, setBoardroomsEnabled] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkStatus = async () => {
      const settings = await getSystemSettings();
      setBoardroomsEnabled(settings.boardroomsEnabled);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: 'Marketplace', href: '#marketplace' },
    { name: 'Features', href: '#features' },
    { name: 'Categories', href: '#services' },
    { name: 'Docs', href: '/help' },
    ...(boardroomsEnabled ? [{ name: 'Boardrooms', href: '/boardrooms', isInternal: true }] : []),
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-black text-black text-2xl italic transition-transform group-hover:scale-110">V</div>
            <span className="font-bold tracking-tighter text-2xl hidden sm:block">VANTAGE</span>
          </Link>
          <Link to="/office-vantage" className="w-1.5 h-1.5 bg-transparent hover:bg-white/10 transition-colors rounded-full -ml-1 mt-6" title="Vantage HQ" />
        </div>

        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
          <ShieldCheck className="w-3 h-3" /> Escrow Secured
        </div>
        
        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex items-center flex-1 max-w-md mx-8 relative">
          <Search className="absolute left-3 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Searching system..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>

        {/* Navigation & Cart Wrapper */}
        <div className="flex items-center gap-4 lg:gap-8">
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isInternal ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-bold text-primary hover:text-white transition-colors flex items-center gap-1"
                >
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold text-zinc-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              )
            ))}
          </div>

          <div className="hidden md:block w-px h-4 bg-white/10" />
          
          {/* Shopping Cart Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-black text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            <AnimatePresence>
              {isCartOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-4 w-80 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[110]"
                >
                  <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <h3 className="font-bold text-sm uppercase tracking-widest">Sanduuqa alaabta</h3>
                    <button onClick={clearCart} className="text-[10px] text-zinc-500 hover:text-red-500 transition-colors flex items-center gap-1">
                      <Trash2 className="w-3 h-3" /> Clear
                    </button>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto no-scrollbar">
                    {cart.length === 0 ? (
                      <div className="p-8 text-center text-zinc-500 text-sm italic">
                        Your cart is empty
                      </div>
                    ) : (
                      <div className="divide-y divide-white/5">
                        {cart.map((item) => (
                          <div key={item.id} className="p-3 flex gap-3 group">
                            <img src={item.url} className="w-12 h-12 rounded-lg object-cover" alt="" />
                            <div className="flex-1">
                              <h4 className="text-xs font-bold text-white">{item.title}</h4>
                              <p className="text-[10px] text-zinc-500">{item.quantity} x {item.price}</p>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-zinc-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {cart.length > 0 && (
                    <div className="p-4 bg-white/5 border-t border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-zinc-400">Total Value</span>
                        <span className="text-sm font-black text-primary">{totalPrice}</span>
                      </div>
                      <Button className="w-full bg-primary text-black font-bold text-xs uppercase tracking-widest">Checkout Now</Button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden sm:block w-px h-4 bg-white/10" />

          {user ? (
            null
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-bold text-zinc-400 hover:text-white transition-colors hidden sm:block">
                Login
              </Link>
              <Link to="/signup">
                <Button className="bg-primary hover:bg-primary/90 text-black font-bold rounded-xl px-4 sm:px-6 text-xs sm:text-sm">
                  Start Trading
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-white/5 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Searching system..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50"
                />
              </div>

              {navLinks.map((link) => 
                link.isInternal ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block text-lg font-bold text-primary hover:text-white transition-colors flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-lg font-bold text-zinc-400 hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                )
              )}
              <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-center text-zinc-400 font-bold">
                  Login
                </Link>
                <Link to="/signup" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-primary text-black font-bold h-12">Start Trading</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
