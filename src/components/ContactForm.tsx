import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { CheckCircle2, Loader2 } from 'lucide-react';

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const company = formData.get('company') as string;
    const goals = formData.get('goals') as string;

    setSubmittedName(name);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Save to localStorage for the Admin Dashboard (Leads tab)
    const newLead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      goals,
      status: 'new',
      timestamp: new Date().toISOString()
    };

    const existingLeads = JSON.parse(localStorage.getItem('vantage_leads') || '[]');
    localStorage.setItem('vantage_leads', JSON.stringify([newLead, ...existingLeads]));

    // Construct mailto link
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}
Email: ${email}
Company: ${company}

Goals:
${goals}`
    );
    
    // Trigger email client in the background or show toast
    // For a cleaner UX, we just show the success dialog and reset the form.
    // If the user wants actual email sending, mailto is a fallback.
    
    setIsSubmitting(false);
    setShowSuccess(true);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden selection:bg-primary/30">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">Let's Build Something <span className="text-primary italic">Legendary</span></h2>
            <p className="text-xl text-white/60 mb-8">
              Ready to take your social presence to the next level? Fill out the form and our strategy team will reach out within 24 hours.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="text-2xl font-bold text-primary">24h</p>
                <p className="text-sm text-white/60">Response Time</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-sm text-white/60">Personalized Strategy</p>
              </div>
            </div>
          </div>
          
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Full Name</label>
                    <Input name="name" placeholder="John Doe" className="bg-white/5 border-white/10 focus:border-primary/50 text-white" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Email Address</label>
                    <Input name="email" type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 focus:border-primary/50 text-white" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Company URL</label>
                  <Input name="company" placeholder="https://yourbrand.com" className="bg-white/5 border-white/10 focus:border-primary/50 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Tell us about your goals</label>
                  <Textarea name="goals" placeholder="I want to scale my brand's TikTok presence..." className="min-h-[120px] bg-white/5 border-white/10 focus:border-primary/50 text-white" required />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="submit-button w-full h-14 text-lg bg-primary hover:bg-primary/90 font-bold text-white transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-md">
          <DialogHeader className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-bold text-white">Thank you, {submittedName}!</DialogTitle>
            <DialogDescription className="text-white/60 text-lg mt-2">
              We have received your message. Our team will get back to you within the next 24 hours.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button 
              onClick={() => setShowSuccess(false)}
              className="bg-primary hover:bg-primary/90 text-white font-bold px-8"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};
