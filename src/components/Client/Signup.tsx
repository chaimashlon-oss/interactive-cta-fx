import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { UserPlus } from 'lucide-react';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'buyer' | 'vendor'>('buyer');
  const [isEnterprise, setIsEnterprise] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roleParam = params.get('role');
    if (roleParam === 'vendor' || roleParam === 'buyer') {
      setRole(roleParam as 'buyer' | 'vendor');
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await signup(username, fullName, password, role, isEnterprise, agreedToTerms);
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
            <UserPlus className="w-6 h-6 text-primary" />
            Create Account
          </CardTitle>
          <CardDescription className="text-white/60">
            Join the Vantage P2P Marketplace to start trading safely
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white"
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
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label>Account Type</Label>
              <div className="flex gap-4">
                <Button 
                  type="button"
                  variant={role === 'buyer' ? 'default' : 'outline'}
                  className={`flex-1 h-10 ${role === 'buyer' ? 'bg-primary text-black' : 'text-white border-white/10'}`}
                  onClick={() => setRole('buyer')}
                >
                  Buyer
                </Button>
                <Button 
                  type="button"
                  variant={role === 'vendor' ? 'default' : 'outline'}
                  className={`flex-1 h-10 ${role === 'vendor' ? 'bg-primary text-black' : 'text-white border-white/10'}`}
                  onClick={() => setRole('vendor')}
                >
                  Vendor
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2 py-2">
              <input
                type="checkbox"
                id="isEnterprise"
                checked={isEnterprise}
                onChange={(e) => setIsEnterprise(e.target.checked)}
                className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary"
              />
              <Label htmlFor="isEnterprise" className="text-sm text-white/80">Register as Enterprise Account</Label>
            </div>
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="tos"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary"
                required
              />
              <Label htmlFor="tos" className="text-xs text-white/60">
                I agree to the <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
              </Label>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Button>
            <div className="text-sm text-center text-white/40">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline font-semibold">
                Login
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Signup;
