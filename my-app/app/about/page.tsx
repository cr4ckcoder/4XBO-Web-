'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Award } from 'lucide-react';
import InteractiveGrid from '@/components/InteractiveGrid'; // Assumed component

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black pt-24">
      <InteractiveGrid />
      
      {/* 1. HERO: The "Why Us" */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.span 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-amber-500 text-sm font-bold tracking-widest uppercase mb-4 block"
        >
          Who We Are
        </motion.span>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-bold mb-8"
        >
          Architects of <br />
          <span className="text-neutral-500">Digital</span> <span className="text-amber-500">Finance.</span>
        </motion.h1>
        <p className="text-xl text-neutral-400 leading-relaxed">
          We don't just fix brokers; we build them. From infrastructure to execution, 
          Automatix provides the invisible backbone that powers billion-dollar trading volumes.
        </p>
      </section>

      {/* 2. VISION & MISSION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12">
        {/* Vision Card */}
        <div className="p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group">
          <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Lightbulb className="text-amber-500 w-12 h-12 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-neutral-400 leading-relaxed">
            To become the global standard for brokerage infrastructure, where technology is no longer 
            a barrier to entry but a catalyst for limitless financial innovation.
          </p>
        </div>

        {/* Mission Card */}
        <div className="p-10 rounded-3xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group">
          <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Target className="text-blue-500 w-12 h-12 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-neutral-400 leading-relaxed">
            To empower brokers with institutional-grade stability, sub-millisecond latency, 
            and automated back-office workflows—ensuring trust is earned on every trade.
          </p>
        </div>
      </section>

      {/* 3. CORE VALUES / TEAM */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h3 className="text-2xl font-bold mb-10 border-l-4 border-amber-500 pl-4">The Pillars of Automatix</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Precision", desc: "In forex, a millisecond is money. We optimize for zero waste.", icon: Target },
            { title: "Integrity", desc: "Transparent code, transparent data. No black boxes.", icon: Users },
            { title: "Excellence", desc: "We don't ship 'good enough'. We ship 'industry leading'.", icon: Award },
          ].map((val, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="p-3 bg-neutral-800 rounded-lg text-amber-500"><val.icon size={20}/></div>
              <div>
                <h4 className="font-bold text-lg mb-2">{val.title}</h4>
                <p className="text-neutral-500 text-sm">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}