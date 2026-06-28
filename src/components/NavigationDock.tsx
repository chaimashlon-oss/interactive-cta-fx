import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, MessageSquare, LifeBuoy, HelpCircle, LayoutDashboard } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const NavigationDock = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [isBoardroomEnabled, setIsBoardroomEnabled] = useState(false);

  useEffect(() => {
    const checkBoardroom = () => {
      setIsBoardroomEnabled(localStorage.getItem('vantage_boardroom_master_switch') === 'true');
    };
    checkBoardroom();
    window.addEventListener('storage', checkBoardroom);
    return () => window.removeEventListener('storage', checkBoardroom);
  }, []);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'chat', icon: MessageSquare, label: 'Chat', path: '/chat' },
    { id: 'support', icon: LifeBuoy, label: 'AI Support', path: '/support' },
    { id: 'help', icon: HelpCircle, label: 'Help', path: '/help' },
    ...(isBoardroomEnabled ? [
      { id: 'boardroom', icon: LayoutDashboard, label: 'Boardroom', path: '/boardroom' }
    ] : []),
  ];

  if (['/login', '/signup'].includes(location.pathname)) return null;
  if (location.pathname.startsWith('/office-vantage')) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] px-4 w-full max-w-lg">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-zinc-900/80 backdrop-blur-2xl border border-white/10 rounded-full p-2 flex items-center justify-between shadow-2xl"
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className="relative group p-3 px-4 flex flex-col items-center gap-1 transition-all"
            >
              <div className={`transition-colors duration-300 ${isActive ? 'text-primary' : 'text-white/50 group-hover:text-white'}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? 'text-primary' : 'text-white/30 group-hover:text-white/60'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="dock-active"
                  className="absolute inset-0 bg-primary/10 rounded-2xl -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};
