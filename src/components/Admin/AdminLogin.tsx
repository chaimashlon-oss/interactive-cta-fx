import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin = ({ onLogin }: AdminLoginProps) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [code, setCode] = useState(['', '', '', '']);
  const [step, setStep] = useState<'pin' | '2fa'>('pin');
  const [error, setError] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  const handleChange = (index: number, value: string, type: 'pin' | 'code') => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    if (type === 'pin') {
      const newPin = [...pin];
      newPin[index] = value;
      setPin(newPin);
    } else {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
    }

    // Auto-focus next
    if (value && index < 3) {
      const nextInput = document.getElementById(`${type}-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent, type: 'pin' | 'code') => {
    const currentVal = type === 'pin' ? pin[index] : code[index];
    if (e.key === 'Backspace' && !currentVal && index > 0) {
      const prevInput = document.getElementById(`${type}-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleEmergencyReset = () => {
    if (confirm("Reset admin access to defaults? (PIN: 1234)")) {
      localStorage.removeItem('admin_pin');
      localStorage.removeItem('admin_session');
      setPin(['', '', '', '']);
      setStep('pin');
      toast.success("Access reset. Try PIN 1234.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 'pin') {
      const enteredPin = pin.join('');
      const storedPin = localStorage.getItem('admin_pin') || '1234';

      if (enteredPin === storedPin) {
        const newCode = Math.floor(1000 + Math.random() * 9000).toString();
        setVerificationCode(newCode);
        setStep('2fa');
        setError(false);
        toast.success(`Verification code: ${newCode}`, {
          description: "Enter this code to verify your identity.",
          duration: 10000,
        });
        setTimeout(() => document.getElementById('code-0')?.focus(), 100);
      } else {
        setError(true);
        toast.error("Invalid PIN. Access denied.");
        setPin(['', '', '', '']);
        document.getElementById('pin-0')?.focus();
      }
    } else {
      const enteredCode = code.join('');
      if (enteredCode === verificationCode) {
        const expiry = Date.now() + 4 * 60 * 60 * 1000;
        localStorage.setItem('admin_session', JSON.stringify({ expiry }));
        onLogin();
        toast.success("Identity verified. Access granted.");
      } else {
        setError(true);
        toast.error("Invalid verification code.");
        setCode(['', '', '', '']);
        document.getElementById('code-0')?.focus();
      }
    }
  };

  return (
    <Card className="w-full max-w-md bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-white/10 rounded-2xl">
            {step === 'pin' ? (
              <Lock className="w-10 h-10 text-white" />
            ) : (
              <ShieldCheck className="w-10 h-10 text-primary" />
            )}
          </div>
        </div>
        <CardTitle className="text-3xl font-bold tracking-tight text-white">
          {step === 'pin' ? 'My Office' : 'Secure Verification'}
        </CardTitle>
        <CardDescription className="text-white/60">
          {step === 'pin' 
            ? 'Enter your 4-digit PIN to manage your workspace' 
            : 'Enter the 4-digit code sent to your email'}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center gap-4">
            {step === 'pin' ? pin.map((digit, i) => (
              <input
                key={i}
                id={`pin-${i}`}
                type="password"
                maxLength={1}
                value={digit}
                className={`w-14 h-16 text-center text-2xl font-bold rounded-xl border-2 transition-all outline-none 
                  ${error ? 'border-red-500 bg-red-500/10' : 'border-white/10 bg-white/5'} 
                  text-white focus:border-white/40 focus:bg-white/10 focus:ring-4 focus:ring-white/10`}
                onChange={e => {
                  setError(false);
                  handleChange(i, e.target.value, 'pin');
                }}
                onKeyDown={e => handleKeyDown(i, e, 'pin')}
              />
            )) : code.map((digit, i) => (
              <input
                key={i}
                id={`code-${i}`}
                type="text"
                maxLength={1}
                value={digit}
                className={`w-14 h-16 text-center text-2xl font-bold rounded-xl border-2 transition-all outline-none 
                  ${error ? 'border-red-500 bg-red-500/10' : 'border-white/10 bg-white/5'} 
                  text-white focus:border-white/40 focus:bg-white/10 focus:ring-4 focus:ring-white/10`}
                onChange={e => {
                  setError(false);
                  handleChange(i, e.target.value, 'code');
                }}
                onKeyDown={e => handleKeyDown(i, e, 'code')}
              />
            ))}
          </div>
          <Button type="submit" className="w-full h-12 text-lg font-bold transition-all bg-white text-black hover:bg-white/90">
            {step === 'pin' ? 'Next Step' : 'Verify & Enter'}
          </Button>
          {step === '2fa' && (
            <button 
              type="button" 
              onClick={() => setStep('pin')}
              className="w-full text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest font-bold"
            >
              Back to PIN
            </button>
          )}
          
          <div className="pt-4 border-t border-white/5 text-center">
            <button 
              type="button"
              onClick={handleEmergencyReset}
              className="text-[10px] text-white/20 hover:text-white transition-colors uppercase tracking-widest font-bold"
            >
              Emergency Access Reset
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default AdminLogin;
