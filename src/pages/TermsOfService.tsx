import React from 'react';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Gavel, Scale, FileCheck, AlertCircle } from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      icon: Scale,
      title: "Agreement to Terms",
      content: "By accessing or using VantageSocial, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site."
    },
    {
      icon: Gavel,
      title: "Use License",
      content: "Permission is granted to temporarily download one copy of the materials on VantageSocial's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title."
    },
    {
      icon: FileCheck,
      title: "Intellectual Property",
      content: "The Service and its original content, features, and functionality are and will remain the exclusive property of VantageSocial and its licensors. Our trademarks and trade dress may not be used in connection with any product or service."
    },
    {
      icon: AlertCircle,
      title: "Limitations of Liability",
      content: "In no event shall VantageSocial or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on VantageSocial."
    }
  ];

  return (
    <div className="dark min-h-screen bg-zinc-950 text-white selection:bg-primary/30">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto space-y-16">
          <header className="text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block p-3 bg-primary/10 rounded-2xl mb-4"
            >
              <FileCheck className="w-8 h-8 text-primary" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight"
            >
              Terms of <span className="text-primary italic">Service</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-xl mx-auto"
            >
              Effective date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </motion.p>
          </header>

          <div className="grid gap-8">
            {sections.map((section, idx) => (
              <motion.section
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm hover:border-primary/20 transition-colors"
              >
                <div className="flex items-start gap-6">
                  <div className="p-3 bg-primary/10 rounded-xl shrink-0">
                    <section.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                    <p className="text-white/60 leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </motion.section>
            ))}
          </div>

          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none bg-white/5 p-8 rounded-3xl border border-white/10"
          >
            <h2 className="text-2xl font-bold mb-6">Service Overview</h2>
            <p className="text-white/60 mb-4">
              VantageSocial provides high-end marketing solutions and social proofing services. By using our platform, you agree to comply with all guidelines and policies set forth in this document.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4">1. Subscription and Fees</h3>
            <p className="text-white/60 mb-4">
              Certain aspects of the Service may be provided for a fee or other charge. If you elect to use paid aspects of the Service, you agree to the pricing and payment terms, as we may update them from time to time.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4">2. Termination</h3>
            <p className="text-white/60 mb-4">
              We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </motion.section>
        </div>
      </main>

      <footer className="py-12 bg-black/40 border-t border-white/5 text-center">
        <p className="text-white/20 text-sm">© {new Date().getFullYear()} VantageSocial. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TermsOfService;
