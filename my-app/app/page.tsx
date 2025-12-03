'use client';
import React from 'react';
import { 
  ArrowRight, 
  BarChart3, 
  CheckCircle, 
  Globe, 
  ArrowDown, 
  ExternalLink, 
  Server, 
  Database, 
  Shield, 
  Settings 
} from 'lucide-react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion'; // Import Variants
// Import your custom components
// Make sure these files exist in your /components folder as previously discussed
import InteractiveGrid from '@/components/InteractiveGrid';
import LogoTicker from '@/components/LogoTicker';

// --- Animation Variants ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] // If this still errors, use: [0.22, 1, 0.36, 1] as const
    } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};
// --- Reusable Components (Local) ---
const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  href 
}: { 
  children: React.ReactNode, 
  variant?: 'primary' | 'outline' | 'text', 
  className?: string,
  href?: string
}) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer relative overflow-hidden group";
  
  const variants = {
    primary: "bg-white text-black hover:bg-neutral-200",
    outline: "border border-neutral-700 text-white hover:border-neutral-500 hover:bg-neutral-900",
    text: "text-amber-500 hover:text-amber-400 p-0"
  };
  
  const content = (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );

  return href ? <Link href={href}>{content}</Link> : content;
};

const SectionBadge = ({ text }: { text: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="flex justify-center mb-6"
  >
    <span className="bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
      {text}
    </span>
  </motion.div>
);

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl group">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-black transition-transform group-hover:rotate-12">
              A
            </div>
            <span>Automatix</span>
          </Link>
          
          {/* Desktop Links */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="hidden md:flex items-center gap-8 text-sm text-neutral-400"
          >
            {[
              { name: 'About', href: '/about' },
              { name: 'Services', href: '/services' },
              { name: 'Products', href: '/products' },
              { name: 'Contact', href: '/contact' }
            ].map((link) => (
               <Link 
                 key={link.name} 
                 href={link.href} 
                 className="hover:text-white hover:text-amber-500 transition-colors"
               >
                 {link.name}
               </Link>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Button variant="outline" className="text-sm px-4 py-2" href="/contact">
              Let's Talk <ArrowRight size={14} />
            </Button>
          </motion.div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex flex-col justify-center">
        
        {/* Interactive Dot Background */}
        <InteractiveGrid />
        
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10 pointer-events-none">
          <SectionBadge text="Building the back office infrastructure" />
          
          <motion.div 
             variants={staggerContainer} 
             initial="hidden" 
             animate="visible"
             className="pointer-events-auto"
          >
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              4X Back Office <br />
              Beyond <span className="text-amber-500 inline-block animate-pulse">✦</span> Limits. <br />
              <span className="text-neutral-500">Amplified With</span>{" "}
              {/* V4 Gradient Text */}
              <span className="bg-gradient-to-r from-amber-500 to-yellow-300 bg-clip-text text-transparent">
                EXPERIENCE.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-neutral-400 text-lg mb-10 max-w-xl mx-auto">
              Configure your vision at your fingertips. Passion driven precision.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex justify-center mb-16">
              <Button href="/contact">Get Started</Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Infinite Logo Marquee */}
        <div className="relative w-full border-y border-white/5 bg-black/20 backdrop-blur-sm pointer-events-auto">
           <LogoTicker />
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 bg-neutral-950/30 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }} 
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Experience The Benefits <br /> Of Our Expertise
            </h2>
            <p className="text-neutral-500">Transforming visions into powerful results.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { icon: BarChart3, title: "Innovative Approach", desc: "Unlock new possibilities with our cutting-edge strategies tailored to your market." },
              { icon: CheckCircle, title: "Seamless Experience", desc: "A smooth workflow from start to finish. We ensure transparency at every step." },
              { icon: Globe, title: "Ongoing Partnership", desc: "We are more than just a service provider; we are your long-term growth partner." }
            ].map((card, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="group p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 hover:bg-neutral-900"
              >
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <card.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- VALUE PROP SECTION --- */}
      <section className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-5xl font-medium leading-snug mb-8">
              We <span className="text-amber-500">Empower</span> Forex Brokers <br />
              To <span className="text-amber-500">Operate Seamlessly</span> Through <br />
              Advanced Technical Infrastructure and <br />
              <span className="text-amber-500">Platform Management.</span>
            </h2>
            
            <p className="text-neutral-400 max-w-xl mx-auto mb-8">
              First impressions matter. That's why our mission is to build stable, efficient, and secure trading environments that define trust from the very first trade.
            </p>

            <div className="flex flex-col items-center gap-8">
              <Button variant="text" className="text-lg" href="/contact">
                Book A Call <ExternalLink size={16}/>
              </Button>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                 <ArrowDown className="text-amber-500 mt-8" size={32} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 border-y border-white/5 bg-neutral-900/20">
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }} 
           whileInView={{ opacity: 1, scale: 1 }} 
           viewport={{ once: true }} 
           transition={{ duration: 0.8 }}
           className="max-w-4xl mx-auto px-6 flex justify-center md:justify-around gap-12 text-center"
        >
          <div>
            <div className="text-5xl font-bold mb-2">15+</div>
            <div className="text-neutral-500 text-sm uppercase tracking-wide">Active Clients</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">4.9</div>
            <div className="text-neutral-500 text-sm uppercase tracking-wide">Average Rating</div>
          </div>
        </motion.div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionBadge text="Our Process" />
          <motion.h2 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="text-4xl font-bold text-center mb-16"
          >
            Expertise That Drives Quality
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
             {[
              { title: "Analyze", desc: "We begin by understanding your specific goals and market needs." },
              { title: "Plan & Organize", desc: "Mapping out the technical architecture with efficiency in mind." },
              { title: "Smart Executions", desc: "Implementing solutions with precision, ensuring zero downtime." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-2xl bg-neutral-900 border border-neutral-800 text-center hover:border-amber-500/30 transition-colors"
              >
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-neutral-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tags Cloud */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              { icon: Server, label: "MT4/MT5 Solutions" },
              { icon: Database, label: "Server Management" },
              { icon: Globe, label: "Bridge & Gateway Integration" },
              { icon: Shield, label: "Data Protection" },
              { icon: Settings, label: "Infrastructure" },
              { icon: Shield, label: "Platform Security" },
              { icon: Globe, label: "Hosting" },
              { icon: BarChart3, label: "Risk Management" },
            ].map((tag, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, borderColor: "rgba(245, 158, 11, 0.5)" }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-sm text-neutral-300 transition-colors cursor-default"
              >
                <tag.icon size={14} className="text-amber-500" />
                {tag.label}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER CTA SECTION --- */}
      <section className="py-32 relative overflow-hidden">
        
        {/* Reuse dot pattern for footer background, rotated */}
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none rotate-180 z-0"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="mb-6 flex justify-center"
          >
             <div className="flex items-center gap-2 font-bold text-xl opacity-50">
              <div className="w-6 h-6 bg-amber-500 rounded flex items-center justify-center text-black text-xs">A</div>
              <span>Automatix</span>
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Let's Turn Your <br /> Dream Into Reality
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            transition={{ delay: 0.2 }} 
            className="text-neutral-400 mb-10"
          >
            Tailoring your vision with white-label solutions <br /> and premium infrastructure support.
          </motion.p>
          
          <Button variant="text" className="text-xl mx-auto" href="/contact">
            Book A Call <ExternalLink size={18}/>
          </Button>

          <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600 gap-4">
            <div className="flex gap-6">
              <Link href="/about" className="hover:text-amber-500 transition-colors">About</Link>
              <Link href="/services" className="hover:text-amber-500 transition-colors">Services</Link>
              <Link href="/products" className="hover:text-amber-500 transition-colors">Products</Link>
              <Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link>
            </div>
            <div>Copyright © 2025. All rights reserved.</div>
          </footer>
        </div>
      </section>

    </main>
  );
}