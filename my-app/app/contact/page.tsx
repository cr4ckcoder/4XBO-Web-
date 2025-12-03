'use client';
import React from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-16">
        
        {/* Left: Info */}
        <div>
          <h1 className="text-5xl font-bold mb-8">Let's Build <br /> Something <span className="text-amber-500">Great.</span></h1>
          <p className="text-neutral-400 text-lg mb-12">
            Whether you are starting a new brokerage or optimizing an existing infrastructure, our engineers are ready to deploy.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-neutral-900 p-3 rounded-lg"><Mail className="text-amber-500" /></div>
              <div>
                <h3 className="font-bold">Email Us</h3>
                <p className="text-neutral-400">hello@automatix.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-neutral-900 p-3 rounded-lg"><Phone className="text-amber-500" /></div>
              <div>
                <h3 className="font-bold">Call Us</h3>
                <p className="text-neutral-400">+1 (800) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-neutral-900 p-3 rounded-lg"><MapPin className="text-amber-500" /></div>
              <div>
                <h3 className="font-bold">Visit HQ</h3>
                <p className="text-neutral-400">123 Financial District, London, UK</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-3xl">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">First Name</label>
                <input type="text" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Last Name</label>
                <input type="text" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Email Address</label>
              <input type="email" className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="john@brokerage.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Message</label>
              <textarea rows={4} className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="Tell us about your project..." />
            </div>

            <button className="w-full bg-amber-500 text-black font-bold py-4 rounded-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-2">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}