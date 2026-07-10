import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, Eye, Zap, Layers, Share2 } from 'lucide-react';

export default function Innovation() {
  const techSpecs = [
    {
      icon: <Cpu className="text-accent-gold" size={18} />,
      title: 'Aetheria-9 Capsule',
      desc: 'The gold physical-digital anchor representing central governance, high-end real estate, and strategic operations. Built on absolute physical-asset reserves.',
      id: '01',
      color: 'text-accent-gold'
    },
    {
      icon: <Layers className="text-accent-cyan" size={18} />,
      title: 'Neptunus-V Torus',
      desc: 'The intercontinental commodities pipeline capsule, simulating real-time multi-currency logistics routing. Orchestrated by advanced systems logic.',
      id: '02',
      color: 'text-accent-cyan'
    },
    {
      icon: <Share2 className="text-accent-amber" size={18} />,
      title: 'Aurelius-X Core',
      desc: 'The automated deep-liquidity investment core, representing private equity acquisitions and sovereign web3 capital asset models.',
      id: '03',
      color: 'text-accent-amber'
    },
  ];

  return (
    <section
      id="showcase"
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden"
    >
      {/* Decorative grids */}
      <div className="absolute inset-y-0 left-[20%] w-[1px] bg-black/[0.03] pointer-events-none" />
      <div className="absolute inset-y-0 right-[20%] w-[1px] bg-black/[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-xs tracking-[0.4em] text-accent-cyan uppercase block mb-3">
            // INTERACTIVE_SHIELDS_SHOWCASE
          </span>
          <h2 className="font-syne text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] uppercase">
            Operating Efficiently. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-neutral-900 to-accent-gold">
              Leading With Innovation.
            </span>
          </h2>
          <div className="w-20 h-[1px] bg-accent-cyan mt-6" />
        </div>

        {/* Bento Grid Concept Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Visual Capsule Description Block (Left) */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-panel p-8 md:p-12 rounded-sm relative overflow-hidden group">
            {/* Soft backdrop blur glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent-cyan/[0.015] blur-[100px] pointer-events-none" />

            <div>
              <span className="font-mono text-[9px] tracking-widest text-accent-cyan block mb-4 uppercase">
                CYBER-PHYSICAL_ASSETS // DEEP_DIVE
              </span>
              <h3 className="font-syne text-2xl md:text-3.5xl font-extrabold text-neutral-900 tracking-wide uppercase mb-6 leading-tight">
                HOLOGRAPHIC DESIGN & <br />ASSET CO-INTEGRATION
              </h3>
              <p className="text-neutral-700 font-light text-sm md:text-base leading-relaxed mb-8 max-w-lg">
                To your side, Albarka’s custom interactive WebGL landscape is rendering the core physical nodes of our ecosystem. These rotating structures are mathematical simulations of our operational nodes. Each capsule spins in direct response to scroll momentum and mouse coordinates.
              </p>

              {/* Tech Spec Rows */}
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-neutral-100 rounded-sm flex items-center justify-center text-accent-cyan">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-neutral-400 tracking-wider block">SHADERS // EMISSION</span>
                    <span className="text-xs text-neutral-600 font-light leading-relaxed">
                      Custom Vertex Shaders deforming terrain with real-time multi-layered sine wave calculus.
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-neutral-100 rounded-sm flex items-center justify-center text-accent-gold">
                    <Eye size={16} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-neutral-400 tracking-wider block">BLOOM // VOLUMETRICS</span>
                    <span className="text-xs text-neutral-600 font-light leading-relaxed">
                      Widespread GPU particle system simulating deep fog and weightless anti-gravity flight.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Indicator */}
            <div className="mt-12 pt-6 border-t border-neutral-200/60 flex items-center justify-between font-mono text-[9px] text-neutral-400 tracking-widest uppercase">
              <span>ACTIVE_REPRESENTATION: TRUE</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                LIVE_PORTAL
              </span>
            </div>
          </div>

          {/* Holographic specs Column (Right) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {techSpecs.map((spec) => (
              <motion.div
                key={spec.id}
                whileHover={{ x: 6, backgroundColor: 'rgba(0, 0, 0, 0.02)' }}
                className="glass-panel p-6 rounded-sm flex gap-5 items-start relative group transition-all duration-300 cursor-pointer"
              >
                {/* Accent border left edge */}
                <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-neutral-200 group-hover:bg-accent-cyan transition-colors duration-500" />
                
                <div className="p-3 bg-neutral-100 rounded-sm flex items-center justify-center text-neutral-700 group-hover:bg-neutral-200 transition-colors">
                  {spec.icon}
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-display text-sm font-semibold tracking-wider text-neutral-800 uppercase">
                      {spec.title}
                    </h4>
                    <span className={`font-mono text-[10px] tracking-wider ${spec.color}`}>
                      // {spec.id}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">
                    {spec.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
