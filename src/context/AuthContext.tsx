import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { saveUser, UserAccount } from '../lib/db';

export interface User {
  id: string;
  username: string;
  fullName: string;
  email?: string;
  role: 'buyer' | 'vendor' | 'admin';
  isEnterprise: boolean;
  strikes: number;
  isBanned: boolean;
  isVerified: boolean;
  is2FAEnabled?: boolean;
  balance: number;
  vantageBalance: number;
  followersCount?: number;
  isOfficial?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (username: string, fullName: string, password: string, role: 'buyer' | 'vendor', isEnterprise: boolean, agreedToTerms: boolean) => Promise<boolean>;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  payFine: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem('client_session');
    
    // Ensure Vantage Official exists in local storage
    let users = JSON.parse(localStorage.getItem('client_users') || '[]');
    if (!users.find((u: any) => u.username === 'vantage')) {
      const vantageOfficial = {
        id: 'vantage-official-id',
        username: 'vantage',
        fullName: 'Vantage Official',
        password: 'vantage-secure-password-2024',
        role: 'admin',
        isEnterprise: true,
        strikes: 0,
        isBanned: false,
        isVerified: true,
        balance: 9999999,
        vantageBalance: 1000000,
        agreedToTerms: true,
        followersCount: 500000,
        isOfficial: true,
        createdAt: Date.now()
      };
      users.push(vantageOfficial);
      localStorage.setItem('client_users', JSON.stringify(users));
      saveUser(vantageOfficial as UserAccount);
    }

    if (session) {
      try {
        const userData = JSON.parse(session);
        setUser(userData);
      } catch (e) {
        localStorage.removeItem('client_session');
      }
    }
    setLoading(false);
  }, []);

  const signup = useCallback(async (
    username: string, 
    fullName: string, 
    password: string, 
    role: 'buyer' | 'vendor',
    isEnterprise: boolean,
    agreedToTerms: boolean
  ) => {
    if (!agreedToTerms) {
      toast.error('You must agree to the Terms of Service');
      return false;
    }

    const users = JSON.parse(localStorage.getItem('client_users') || '[]');
    if (users.find((u: any) => u.username === username)) {
      toast.error('Username already taken');
      return false;
    }

    const newUser: UserAccount & { password?: string } = { 
      id: crypto.randomUUID(), 
      username, 
      fullName, 
      password,
      role,
      isEnterprise,
      strikes: 0,
      isBanned: false,
      isVerified: false,
      balance: 1000,
      vantageBalance: 0,
      agreedToTerms,
      createdAt: Date.now()
    };

    users.push(newUser);
    localStorage.setItem('client_users', JSON.stringify(users));
    await saveUser(newUser as UserAccount);

    const sessionUser = { 
      id: newUser.id, 
      username: newUser.username, 
      fullName: newUser.fullName,
      role: newUser.role,
      isEnterprise: newUser.isEnterprise,
      strikes: newUser.strikes,
      isBanned: newUser.isBanned,
      isVerified: newUser.isVerified,
      balance: newUser.balance,
      vantageBalance: newUser.vantageBalance
    };

    localStorage.setItem('client_session', JSON.stringify(sessionUser));
    setUser(sessionUser);
    toast.success('Account created successfully!');
    return true;
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('client_users') || '[]');
    const foundUser = users.find((u: any) => u.username === username && u.password === password);

    if (foundUser) {
      if (foundUser.isBanned) {
        toast.error(`Your account is banned. Strikes: ${foundUser.strikes}. Please pay the fine to unlock.`);
        return false;
      }

      const sessionUser = { 
        id: foundUser.id, 
        username: foundUser.username, 
        fullName: foundUser.fullName,
        email: foundUser.email,
        role: foundUser.role,
        isEnterprise: foundUser.isEnterprise,
        strikes: foundUser.strikes,
        isBanned: foundUser.isBanned,
        isVerified: foundUser.isVerified,
        is2FAEnabled: foundUser.is2FAEnabled,
        balance: foundUser.balance,
        vantageBalance: foundUser.vantageBalance || 0
      };
      localStorage.setItem('client_session', JSON.stringify(sessionUser));
      setUser(sessionUser);
      toast.success(`Welcome back, ${foundUser.fullName}!`);
      return true;
    } else {
      toast.error('Invalid username or password');
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('client_session');
    setUser(null);
    toast.info('Logged out successfully');
  }, []);

  const payFine = useCallback(async () => {
    if (!user) return;
    
    const fineAmount = user.strikes * 100;
    if (user.balance < fineAmount) {
      toast.error('Insufficient balance to pay fine');
      return;
    }

    const users = JSON.parse(localStorage.getItem('client_users') || '[]');
    const userIdx = users.findIndex((u: any) => u.id === user.id);
    
    if (userIdx > -1) {
      users[userIdx].balance -= fineAmount;
      users[userIdx].isBanned = false;
      users[userIdx].strikes = 0;
      localStorage.setItem('client_users', JSON.stringify(users));
      
      const updatedUser = { ...user, balance: users[userIdx].balance, isBanned: false, strikes: 0 };
      localStorage.setItem('client_session', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      await saveUser(users[userIdx]);
      
      toast.success(`Fine of $${fineAmount} paid. Your account is now active.`);
    }
  }, [user]);

  const refreshUser = useCallback(async () => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('client_users') || '[]');
    const foundUser = users.find((u: any) => u.id === user.id);
    if (foundUser) {
      const sessionUser = { 
        id: foundUser.id, 
        username: foundUser.username, 
        fullName: foundUser.fullName,
        email: foundUser.email,
        role: foundUser.role,
        isEnterprise: foundUser.isEnterprise,
        strikes: foundUser.strikes,
        isBanned: foundUser.isBanned,
        isVerified: foundUser.isVerified,
        is2FAEnabled: foundUser.is2FAEnabled,
        balance: foundUser.balance,
        vantageBalance: foundUser.vantageBalance || 0
      };
      localStorage.setItem('client_session', JSON.stringify(sessionUser));
      setUser(sessionUser);
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, payFine, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
