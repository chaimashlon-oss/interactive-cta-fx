import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'sonner';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Features } from './components/Features';
import Login from './components/Client/Login';
import Signup from './components/Client/Signup';
import { MarketplaceFeed } from './components/Portfolio';
import { AdminPortal } from './components/Admin/Portal';
import { CommunityChat } from './components/CommunityChat';
import { AiSupport } from './components/AiSupport';
import { HelpCenter } from './components/HelpCenter';
import { LandingLayout } from './components/Layout/LandingLayout';
import { BoardroomTabs } from './components/Boardroom/BoardroomTabs';

const ProtectedRoute = ({ children, role }: { children: React.ReactNode, role?: 'buyer' | 'vendor' | 'admin' }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="h-screen w-screen flex items-center justify-center bg-black text-white">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return <>{children}</>;
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
        <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <LandingLayout>
                <Hero />
                <MarketplaceFeed />
                <Features />
                <Services />
              </LandingLayout>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/chat" element={
              <ProtectedRoute>
                <div className="pt-20 min-h-screen bg-black">
                  <CommunityChat />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/boardrooms" element={
              <ProtectedRoute>
                <div className="pt-24 min-h-screen bg-black">
                  <BoardroomTabs />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/support" element={
              <ProtectedRoute>
                <div className="pt-20 min-h-screen bg-black">
                  <AiSupport />
                </div>
              </ProtectedRoute>
            } />

            <Route path="/help" element={
              <ProtectedRoute>
                <div className="pt-20 min-h-screen bg-black">
                  <HelpCenter />
                </div>
              </ProtectedRoute>
            } />

            {/* Secure HQ Office Portal */}
            <Route path="/office-vantage/*" element={<AdminPortal />} />

            <Route path="/admin/*" element={<Navigate to="/office-vantage" replace />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          <Toaster position="top-center" richColors theme="dark" />
        </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
