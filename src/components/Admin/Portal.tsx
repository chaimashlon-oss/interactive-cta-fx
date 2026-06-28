import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  Settings, 
  BarChart3, 
  Search, 
  Bell,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { useAuth } from '../../context/AuthContext';
import { AdminDashboard } from './Dashboard';
import AdminLogin from './AdminLogin';
import { getAllUsers, saveUser, UserAccount } from '../../lib/db';
import { toast } from 'sonner';

const UserManagement = () => {
  const [users, setUsers] = React.useState<UserAccount[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    getAllUsers().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const handleToggleVerification = async (user: UserAccount) => {
    const updatedUser = { ...user, isVerified: !user.isVerified };
    await saveUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    toast.success(`User ${user.username} ${updatedUser.isVerified ? 'verified' : 'unverified'}`);
  };

  return (
    <Card className="bg-zinc-900/50 border-white/5">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>User Management</CardTitle>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            placeholder="Search users..." 
            className="bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-400">
                  {user.username[0].toUpperCase()}
                </div>
                <div>
                  <div className="font-bold">{user.fullName}</div>
                  <div className="text-xs text-zinc-500">@{user.username} • {user.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <span className="text-sm font-medium px-3 py-1 rounded-full bg-white/5 capitalize">{user.role}</span>
                <span className={`text-sm ${user.isVerified ? 'text-green-500' : 'text-amber-500'}`}>
                  {user.isVerified ? 'Verified' : 'Unverified'}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleToggleVerification(user)}
                >
                  {user.isVerified ? 'Revoke' : 'Verify'}
                </Button>
              </div>
            </div>
          ))}
          {users.length === 0 && !loading && (
            <div className="p-8 text-center text-zinc-500">No users found in database.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const AdminPortal = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = React.useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  React.useEffect(() => {
    const session = localStorage.getItem('admin_session');
    if (session) {
      const { expiry } = JSON.parse(session);
      if (Date.now() < expiry) {
        setIsAdminAuthenticated(true);
      } else {
        localStorage.removeItem('admin_session');
      }
    }
  }, []);

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 luxury-gradient">
        <AdminLogin onLogin={() => setIsAdminAuthenticated(true)} />
      </div>
    );
  }

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/office-vantage' },
    { icon: Users, label: 'Users', path: '/office-vantage/users' },
    { icon: ShieldCheck, label: 'Verifications', path: '/office-vantage/verifications' },
    { icon: BarChart3, label: 'Analytics', path: '/office-vantage/analytics' },
    { icon: Settings, label: 'Settings', path: '/office-vantage/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} border-r border-white/10 transition-all duration-300 hidden md:flex flex-col`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-black text-black text-xl italic">V</div>
          {isSidebarOpen && <span className="font-bold tracking-tighter text-xl">ADMIN</span>}
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-300 ${
                  isActive ? 'bg-primary text-black font-bold' : 'text-zinc-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {isSidebarOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] text-zinc-500 font-bold">ADM</div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <div className="text-xs font-bold truncate">Admin Office</div>
                <div className="text-[10px] text-zinc-500 truncate">Vantage Private HQ</div>
              </div>
            )}
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('admin_session');
              setIsAdminAuthenticated(false);
            }}
            className="w-full mt-4 flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            {isSidebarOpen && <span className="text-sm font-bold">Close Office</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
            <h2 className="font-bold text-lg hidden md:block">
              {menuItems.find(m => m.path === location.pathname)?.label || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
            </Button>
            <div className="w-px h-8 bg-white/10 mx-2" />
            <div className="text-sm font-medium">System Status: <span className="text-green-500">Operational</span></div>
          </div>
        </header>

        <div className="p-8 pb-32 max-w-7xl mx-auto w-full">
          <Routes>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="*" element={<div className="p-12 text-center text-zinc-500">Module under development</div>} />
          </Routes>
        </div>
      </main>
    </div>
  );
};
