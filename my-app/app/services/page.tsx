'use client';
import React from 'react';
import { Server, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Server,
      title: "MT4/MT5 Server Management",
      price: "Starting at $500/mo",
      features: ["24/7 Uptime Monitoring", "Plugin Configuration", "Failover Setup", "Latency Optimization"]
    },
    {
      icon: ShieldCheck,
      title: "Risk Management Audits",
      price: "Custom Quote",
      features: ["A/B Book Analysis", "Exposure Alerts", "Toxic Flow Detection", "Hedging Strategies"]
    },
    {
      icon: Globe,
      title: "White Label Setup",
      price: "Turnkey Solution",
      features: ["Branded Platform", "Legal Entity Assistance", "Liquidity Connection", "CRM Integration"]
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">Elite <span className="text-amber-500">Services</span></h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            We handle the heavy lifting of server administration and liquidity bridging so you can focus on acquiring clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="group p-8 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-500 transition-colors duration-300">
              <service.icon className="w-12 h-12 text-neutral-600 group-hover:text-amber-500 mb-6 transition-colors" />
              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-amber-500 font-mono mb-6">{service.price}</p>
              
              <ul className="space-y-3">
                {service.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-2 text-neutral-400 text-sm">
                    <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full group-hover:bg-amber-500"></div>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}