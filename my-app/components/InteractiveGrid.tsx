'use client';
import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export default function InteractiveGrid() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div 
      className="absolute inset-0 z-0 overflow-hidden pointer-events-auto" 
      onMouseMove={handleMouseMove}
    >
      {/* 1. Base Static Dot Grid (Low Opacity) 
          We use radial-gradient here to draw the dots.
      */}
      <div 
        className="absolute inset-0 h-full w-full bg-black bg-[radial-gradient(rgba(120,120,120,0.2)_1px,transparent_1px)] bg-[size:24px_24px]" 
      />

      {/* 2. The "Flashlight" Reveal Layer (Brighter Dots) */}
      <motion.div
        className="absolute inset-0 h-full w-full bg-black pointer-events-none"
        style={{
          // This mask reveals the layer below (or applies the gradient). 
          // Actually, let's overlap a brighter dot pattern only where the mouse is.
          maskImage: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              black,
              transparent
            )
          `,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              black,
              transparent
            )
          `,
        }}
      >
         {/* Brighter dots that only show under the mask */}
         <div className="absolute inset-0 h-full w-full bg-[radial-gradient(rgba(255,255,255,0.8)_1.5px,transparent_1.5px)] bg-[size:24px_24px]" />
      </motion.div>
    </div>
  );
}