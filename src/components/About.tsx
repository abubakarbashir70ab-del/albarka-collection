import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, Compass, Landmark } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 35, opacity: 0, filter: 'blur(4px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Luxury Pillars that define Albarka Collection
  const pillars = [
    {
      icon: <Shield className="text-accent-gold" size={20} />,
      title: 'Uncompromising Trust',
      detail: 'Operating at the highest tier of institutional safety and corporate governance globally.',
    },
    {
      icon: <Compass className="text-accent-cyan" size={20} />,
      title: 'Disruptive Innovation',
      detail: 'Leveraging cutting-edge technologies, systems engineering, and creative asset design.',
    },
    {
      icon: <Landmark className="text-accent-amber" size={20} />,
      title: 'Generational Value',
      detail: 'Crafting luxury infrastructure, robust liquidity models, and architectural masterpieces.',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden"
    >
      {/* Structural background lines */}
      <div className="absolute left-[10%] top-0 bottom-0 w-[1px] bg-black/[0.03] pointer-events-none" />
      <div className="absolute right-[10%] top-0 bottom-0 w-[1px] bg-black/[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Vision Statement */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Indicator */}
          <motion.div
            variants={itemVariants}
            className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase mb-4"
          >
            // IDENTITY_MANIFESTO
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="font-syne text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.15] mb-6"
          >
            Creating Tomorrow’s <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-neutral-900 to-neutral-900">
              Legacy.
            </span>
          </motion.h2>

          {/* Luxury Animated Divider Line */}
          <motion.div
            variants={itemVariants}
            className="w-24 h-[1px] bg-accent-gold mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />

          {/* Descriptive text */}
          <motion.p
            variants={itemVariants}
            className="text-neutral-700 font-light text-base md:text-lg leading-relaxed max-w-2xl mb-8"
          >
            Albarka Collection is dedicated to building premium brands, innovative ventures, and long-term value through excellence, strategic investment, and uncompromising quality. We believe that true luxury lies in absolute precision, beautiful proportions, and bold global action.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-neutral-500 font-light text-sm md:text-base leading-relaxed max-w-2xl"
          >
            By synthesizing intercontinental supply chains, high-end private equity acquisitions, and architectural physical-digital designs, we empower global investors to participate in secure, timeless portfolios built for the next century.
          </motion.p>
        </motion.div>

        {/* Right Column: Glass Pillars / Cards */}
        <motion.div
          className="lg:col-span-5 flex flex-col gap-6 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ x: 10, backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
              className="glass-panel p-8 rounded-sm relative group overflow-hidden transition-all duration-300 cursor-pointer"
            >
              {/* Subtle top edge hover glow line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="flex gap-5 items-start">
                <div className="p-3 bg-neutral-100 rounded-sm flex items-center justify-center transition-colors duration-300 group-hover:bg-accent-gold/10">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-wider text-neutral-800 uppercase mb-2 group-hover:text-accent-gold transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
