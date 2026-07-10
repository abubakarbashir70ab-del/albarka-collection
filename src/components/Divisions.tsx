import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DIVISIONS, BusinessDivision } from '../types';
import { Compass, Shield, Activity, Landmark, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';

export default function Divisions() {
  const [divisionsList, setDivisionsList] = useState<BusinessDivision[]>(DIVISIONS);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>('group');

  useEffect(() => {
    const q = query(collection(db, 'divisions'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: BusinessDivision[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as BusinessDivision);
      });
      if (items.length > 0) {
        setDivisionsList(items);
      }
    }, (error) => {
      console.warn("Error streaming divisions:", error);
    });
    return () => unsubscribe();
  }, []);


  // Map accents to styling configurations
  const themeMap = {
    gold: {
      borderHover: 'hover:border-accent-gold/40',
      textAccent: 'text-accent-gold',
      glow: 'shadow-accent-gold/10',
      badge: 'bg-accent-gold/10 text-accent-gold border-accent-gold/20',
      bullet: 'text-accent-gold',
    },
    cyan: {
      borderHover: 'hover:border-accent-cyan/40',
      textAccent: 'text-accent-cyan',
      glow: 'shadow-accent-cyan/10',
      badge: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
      bullet: 'text-accent-cyan',
    },
    amber: {
      borderHover: 'hover:border-accent-amber/40',
      textAccent: 'text-accent-amber',
      glow: 'shadow-accent-amber/10',
      badge: 'bg-accent-amber/10 text-accent-amber border-accent-amber/20',
      bullet: 'text-accent-amber',
    }
  };

  // Associate icons based on divisions
  const getIcon = (id: string, colorClass: string) => {
    switch (id) {
      case 'group':
        return <Shield className={colorClass} size={24} />;
      case 'trading':
        return <Activity className={colorClass} size={24} />;
      case 'capital':
        return <Landmark className={colorClass} size={24} />;
      default:
        return <Compass className={colorClass} size={24} />;
    }
  };

  return (
    <section
      id="divisions"
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden bg-neutral-50/50"
    >
      {/* Background soft lighting highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-gold/[0.02] blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase block mb-3">
              // BUSINESS_DIVISIONS
            </span>
            <h2 className="font-syne text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.15]">
              Pillars of Visionary <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-neutral-900">
                Enterprise.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-600 text-sm font-light leading-relaxed">
            Our activities span strategic holdings, supply logistics, and active wealth asset structures. Click a division to explore its core offerings and architectural pillars.
          </p>
        </div>

        {/* Divisions Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
            {divisionsList.map((division) => {
              const theme = themeMap[division.accent];
              const isSelected = selectedId === division.id;
              const isHovered = hoveredId === division.id;

              return (
                <motion.div
                  key={division.id}
                  id={`division-${division.id}`}
                  onClick={() => setSelectedId(division.id)}
                  onMouseEnter={() => setHoveredId(division.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  whileHover={{ y: -4 }}
                  className={`glass-panel p-8 rounded-sm cursor-pointer transition-all duration-500 relative overflow-hidden flex flex-col md:flex-row gap-6 items-start md:items-center ${
                    isSelected 
                      ? `border-accent-${division.accent}/50 bg-neutral-100/80 shadow-2xl ${theme.glow}` 
                      : 'border-neutral-200/60 hover:border-neutral-300 bg-neutral-50/50'
                  }`}
                >
                  {/* Subtle color flare in background on hover/selection */}
                  <div 
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-radial from-accent-${division.accent}/5 to-transparent pointer-events-none`} 
                    style={{
                      opacity: isSelected ? 0.08 : isHovered ? 0.04 : 0
                    }}
                  />

                  {/* Left Icon Accent */}
                  <div className={`p-4 bg-neutral-100 rounded-sm flex items-center justify-center transition-all duration-300 ${
                    isSelected ? `bg-accent-${division.accent}/10` : ''
                  }`}>
                    {getIcon(division.id, isSelected ? theme.textAccent : 'text-neutral-500')}
                  </div>

                  {/* Core Card Info */}
                  <div className="flex-1">
                    <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase block mb-1">
                      DIVISION_ID: // 00{division.id === 'group' ? 1 : division.id === 'trading' ? 2 : 3}
                    </span>
                    <h3 className={`font-syne text-xl font-bold tracking-wide transition-colors duration-300 ${
                      isSelected ? theme.textAccent : 'text-neutral-800 group-hover:text-neutral-900'
                    }`}>
                      {division.title}
                    </h3>
                    <p className="text-xs text-neutral-500 font-light tracking-wide mt-1 line-clamp-1">
                      {division.subheading}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <div className={`transition-all duration-500 ${
                    isSelected ? `${theme.textAccent} translate-x-1 -translate-y-1` : 'text-neutral-300'
                  }`}>
                    <ArrowUpRight size={18} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Deep-dive Detail Screen */}
          <div className="lg:col-span-6">
            {divisionsList.map((division) => {
              if (division.id !== selectedId) return null;
              const theme = themeMap[division.accent];

              return (
                <motion.div
                  key={division.id}
                  initial={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel p-8 md:p-12 rounded-sm h-full flex flex-col justify-between border-l-2"
                  style={{
                    borderLeftColor: division.accent === 'gold' ? '#C9A45B' : division.accent === 'cyan' ? '#00E5FF' : '#FFB347'
                  }}
                >
                  <div>
                    {/* Header Badge */}
                    <div className="flex items-center justify-between border-b border-neutral-200/60 pb-6 mb-8">
                      <span className={`px-3 py-1 font-mono text-[9px] tracking-widest border uppercase rounded-full ${theme.badge}`}>
                        {division.subheading}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-400 tracking-widest uppercase">
                        STABLE_ID // 100{division.id === 'group' ? 1 : division.id === 'trading' ? 2 : 3}
                      </span>
                    </div>

                    {/* Description */}
                    <h4 className="font-syne text-2xl md:text-3xl font-extrabold tracking-wide text-neutral-900 mb-6 uppercase">
                      {division.title}
                    </h4>

                    <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed mb-8">
                      {division.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-4">
                      <h5 className="font-display text-[10px] tracking-widest text-neutral-400 uppercase font-semibold mb-3">
                        CORE_PILLARS // KEY_DELIVERABLES
                      </h5>
                      {division.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-3">
                          <CheckCircle2 size={15} className={theme.bullet} />
                          <span className="text-xs text-neutral-700 font-mono tracking-wider">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Security Disclaimer */}
                  <div className="mt-12 pt-6 border-t border-neutral-200/60 flex items-center justify-between font-mono text-[9px] text-neutral-400 tracking-widest uppercase">
                    <span>SECURITY_CLASS: LEVEL_4</span>
                    <span>RESTRICTED_ACCESS // LIVE</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
