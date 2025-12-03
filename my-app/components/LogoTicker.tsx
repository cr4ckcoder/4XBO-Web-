'use client';
import React from 'react';
import { motion } from 'framer-motion';

const partners = [
  "MetaTrader",
  "PrimeXM",
  "Tools For Brokers",
  "Centroid",
  "Brokeree",
  "MetaQuotes"
];

export default function LogoTicker() {
  return (
    <div className="w-full py-12 overflow-hidden flex relative z-10">
      
      {/* FADED EDGES MASK 
        This linear-gradient mask makes the content transparent at the start and end,
        and fully opaque in the center.
      */}
      <div className="absolute inset-0 pointer-events-none z-20 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] bg-transparent"></div>

      {/* MOVING CONTAINER */}
      <motion.div
        className="flex shrink-0 gap-16 pr-16"
        initial={{ x: 0 }}
        animate={{ x: "-50%" }} 
        transition={{
          duration: 30, // Adjust speed: higher = slower
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* We render the list twice to create the seamless loop effect */}
        {[...partners, ...partners].map((partner, index) => (
          <div key={index} className="flex items-center gap-3 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-default">
            {/* The Dot Icon */}
            <div className="w-3 h-3 rounded-full bg-neutral-800 border border-neutral-700" />
            
            {/* The Text */}
            <span className="text-xl font-medium text-neutral-300 whitespace-nowrap">
              {partner}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}