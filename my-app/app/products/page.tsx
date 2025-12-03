'use client';
import React from 'react';
import { Layers, PieChart, Repeat, Lock } from 'lucide-react';

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-24 pb-20">
       {/* Use a different pattern here for variety if desired, or keep standard */}
      <div className="absolute inset-0 bg-dot-pattern opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h1 className="text-5xl font-bold mb-16 text-center">Our <span className="text-amber-500">Product Suite</span></h1>

        {/* Product 1: CRM */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
          <div className="w-full md:w-1/2 h-64 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-3xl border border-neutral-700 flex items-center justify-center">
            <span className="text-neutral-600 font-mono text-sm">[ UI Screenshot Placeholder ]</span>
          </div>
          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="text-amber-500" />
              <span className="text-sm font-bold uppercase tracking-wider text-neutral-500">The Core</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Automatix CRM 3.0</h2>
            <p className="text-neutral-400 mb-6">
              A specialized Trader's Room designed for high-conversion funnels. 
              Integrated KYC, automated deposits, and IB multi-tier commission structures built-in.
            </p>
            <button className="text-amber-500 border-b border-amber-500 pb-1 hover:text-white hover:border-white transition-colors">
              View Specs
            </button>
          </div>
        </div>

        {/* Product 2: Copy Trading */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
           <div className="w-full md:w-1/2 h-64 bg-gradient-to-bl from-neutral-800 to-neutral-900 rounded-3xl border border-neutral-700 flex items-center justify-center">
            <span className="text-neutral-600 font-mono text-sm">[ Social Trading Graph ]</span>
          </div>
          <div className="w-full md:w-1/2">
             <div className="flex items-center gap-3 mb-4">
              <Repeat className="text-blue-500" />
              <span className="text-sm font-bold uppercase tracking-wider text-neutral-500">Social Module</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">SyncMaster Copy Trader</h2>
            <p className="text-neutral-400 mb-6">
              Allow your retail clients to follow master accounts with zero latency. 
              Supports cross-server copying and equity-based lot sizing.
            </p>
            <button className="text-blue-500 border-b border-blue-500 pb-1 hover:text-white hover:border-white transition-colors">
              View Specs
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}