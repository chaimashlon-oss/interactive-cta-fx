import React from 'react';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: ShieldCheck,
      title: "Data Protection",
      content: "We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. Your data is encrypted and stored in secure environments."
    },
    {
      icon: Lock,
      title: "Information Security",
      content: "We restrict access to personal information to VantageSocial employees, contractors, and agents who need that information to process it for us, and who are subject to strict contractual confidentiality obligations."
    },
    {
      icon: Eye,
      title: "Transparency",
      content: "We are committed to being transparent about how we collect and use your data. We only collect information that is necessary to provide you with the best possible service and experience."
    },
    {
      icon: FileText,
      title: "Compliance",
      content: "We regularly review our compliance with our Privacy Policy. We also adhere to several self-regulatory frameworks, including GDPR and CCPA guidelines where applicable."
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
              <ShieldCheck className="w-8 h-8 text-primary" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight"
            >
              Privacy <span className="text-primary italic">Policy</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-xl mx-auto"
            >
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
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
            <h2 className="text-2xl font-bold mb-6">Full Disclosure</h2>
            <p className="text-white/60 mb-4">
              VantageSocial ("we," "us," or "our") operates the VantageSocial platform. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4">1. Information Collection and Use</h3>
            <p className="text-white/60 mb-4">
              We collect several different types of information for various purposes to provide and improve our Service to you. Types of data collected include Email Address, First Name, Last Name, and Usage Data.
            </p>
            <h3 className="text-xl font-bold mt-8 mb-4">2. Use of Data</h3>
            <p className="text-white/60 mb-4">
              VantageSocial uses the collected data for various purposes: to provide and maintain the Service, to notify you about changes to our Service, to provide customer care and support, and to monitor the usage of the Service.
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

export default PrivacyPolicy;
