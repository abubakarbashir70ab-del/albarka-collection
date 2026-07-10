import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onScrollToDiscover: () => void;
}

export default function Hero({ onScrollToDiscover }: HeroProps) {
  // Animation settings for luxury slow-reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0, filter: 'blur(4px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // Custom slow bezier
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 z-10 select-none overflow-hidden"
    >
      {/* Background ambient lighting overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white pointer-events-none" />

      {/* Decorative vertical lines */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-black/5 -translate-x-1/2 pointer-events-none" />
      <div className="absolute left-[15%] top-0 bottom-0 w-[1px] bg-black/[0.02] pointer-events-none hidden lg:block" />
      <div className="absolute right-[15%] top-0 bottom-0 w-[1px] bg-black/[0.02] pointer-events-none hidden lg:block" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl relative z-10 flex flex-col items-center mt-12 md:mt-0"
      >
        {/* Est. 2009 — Global Excellence Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-4 inline-block px-3.5 py-1.5 border border-accent-gold/30 rounded-full text-[10px] uppercase tracking-[0.3em] text-accent-gold bg-accent-gold/5 font-mono"
        >
          Est. 2009 — Global Excellence
        </motion.div>

        {/* Brand Main Heading with Serif Styling */}
        <motion.h1
          variants={itemVariants}
          className="font-syne text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 uppercase relative mb-6"
        >
          ALBARKA COLLECTION
          <br />
          <span className="italic font-serif font-light text-accent-gold lowercase tracking-normal">
            beyond imagination
          </span>
        </motion.h1>

        {/* Timeless Mission Statement */}
        <motion.p
          variants={itemVariants}
          className="max-w-xl text-secondary-text font-sans text-sm md:text-base leading-relaxed tracking-wide text-neutral-700 mt-6 px-4 font-light"
        >
          Crafting timeless value through visionary leadership, disruptive technology, and uncompromising institutional quality.
        </motion.p>

        {/* CTA Button Block */}
        <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4">
          <button
            onClick={onScrollToDiscover}
            className="px-8 py-3.5 border border-accent-gold bg-accent-gold/5 hover:bg-accent-gold hover:text-bg-matte font-display text-[11px] font-semibold tracking-[0.25em] text-accent-gold uppercase rounded-sm transition-all duration-500 cursor-pointer"
          >
            EXPLORE LEGACY
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 border border-neutral-200 bg-transparent hover:border-neutral-400 font-display text-[11px] font-medium tracking-[0.25em] text-neutral-800 uppercase rounded-sm transition-all duration-500 cursor-pointer"
          >
            GET IN TOUCH
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1.0 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        onClick={onScrollToDiscover}
      >
        <span className="font-mono text-[9px] tracking-[0.4em] text-neutral-500 uppercase">
          SCROLL TO DISCOVER
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-accent-gold mt-1"
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
