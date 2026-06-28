import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { LogIn, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const { login, refreshUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (show2FA) {
      if (twoFactorCode === '123456') {
        setIsLoading(true);
        const users = JSON.parse(localStorage.getItem('client_users') || '[]');
        const foundUser = users.find((u: any) => u.username === username);
        
        const sessionUser = { ...foundUser };
        delete sessionUser.password;
        localStorage.setItem('client_session', JSON.stringify(sessionUser));
        
        await refreshUser();
        setIsLoading(false);
        toast.success('2FA Verified. Welcome back!');
        navigate('/');
      } else {
        toast.error('Invalid 2FA code. Hint: Use 123456');
      }
      return;
    }

    setIsLoading(true);
    
    const users = JSON.parse(localStorage.getItem('client_users') || '[]');
    const foundUser = users.find((u: any) => u.username === username && u.password === password);

    if (foundUser?.is2FAEnabled) {
      setIsLoading(false);
      setShow2FA(true);
      toast.info('Two-Factor Authentication Required');
      return;
    }

    const success = await login(username, password);
    setIsLoading(false);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="border-white/10 bg-black/60 backdrop-blur-xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <LogIn className="w-6 h-6 text-primary" />
            Client Login
          </CardTitle>
          <CardDescription className="text-white/60">
            {show2FA ? 'Enter the code from your authenticator app' : 'Enter your credentials to access your dashboard'}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <AnimatePresence mode="wait">
              {!show2FA ? (
                <motion.div
                  key="credentials"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="johndoe"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="2fa"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 text-center"
                >
                  <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 mb-2">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="2fa-code">Authentication Code</Label>
                    <Input
                      id="2fa-code"
                      type="text"
                      placeholder="123456"
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-center text-2xl tracking-[0.5em] h-14"
                      maxLength={6}
                    />
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setShow2FA(false)} 
                    className="text-xs text-white/40 hover:text-white transition-colors"
                  >
                    Back to credentials
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12"
              disabled={isLoading}
            >
              {isLoading ? 'Authenticating...' : (show2FA ? 'Verify & Login' : 'Login')}
            </Button>
            <div className="text-sm text-center text-white/40">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary hover:underline font-semibold">
                Sign up
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Login;
