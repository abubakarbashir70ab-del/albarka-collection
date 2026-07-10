import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { TIMELINE, Milestone } from '../types';
import { Calendar, Layers, ExternalLink } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';

export default function Timeline() {
  const [timelineList, setTimelineList] = useState<Milestone[]>(TIMELINE);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isSectionInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const q = query(collection(db, 'timeline'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Milestone[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as any);
      });
      if (items.length > 0) {
        items.sort((a, b) => parseInt(a.year, 10) - parseInt(b.year, 10));
        setTimelineList(items);
      }
    }, (error) => {
      console.warn("Error streaming timeline:", error);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden"
    >
      {/* Decorative vertical lines */}
      <div className="absolute inset-y-0 left-[15%] w-[1px] bg-black/[0.03] pointer-events-none hidden lg:block" />
      <div className="absolute inset-y-0 right-[15%] w-[1px] bg-black/[0.03] pointer-events-none hidden lg:block" />

      <div className="max-w-5xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-24 flex flex-col items-center">
          <span className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase block mb-3">
            // HISTORIC_EVOLUTION
          </span>
          <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight uppercase">
            The Albarka Journey.
          </h2>
          <div className="w-16 h-[1.5px] bg-accent-gold mt-4" />
          <p className="max-w-md text-neutral-600 text-xs font-light mt-4 tracking-wide leading-relaxed">
            Deliberate milestones engineered through systematic growth, institutional expansion, and premium asset consolidation.
          </p>
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative mt-12">
          
          {/* Centered vertical connecting line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-neutral-200 -translate-x-1/2 pointer-events-none" />

          {/* Animated filled vertical line */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 w-[1.5px] bg-gradient-to-b from-accent-gold via-accent-cyan to-accent-amber -translate-x-1/2 pointer-events-none"
            initial={{ height: 0 }}
            animate={isSectionInView ? { height: '100%' } : {}}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />

          {/* Timeline Items */}
          <div className="space-y-16 relative">
            {timelineList.map((milestone, idx) => {
              const isEven = idx % 2 === 0;


              return (
                <div 
                  key={milestone.year} 
                  className={`flex flex-col md:flex-row items-stretch gap-8 md:gap-0 relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Card */}
                  <div className="w-full md:w-[45%] flex flex-col">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      animate={isSectionInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: idx * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -4 }}
                      className="glass-panel p-8 rounded-sm relative group cursor-pointer transition-all duration-300"
                    >
                      {/* Interactive glowing header strip */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                       <div className="flex justify-between items-start mb-4">
                        <span className="font-syne text-xl font-bold tracking-wide text-neutral-800 group-hover:text-accent-gold transition-colors">
                          {milestone.title}
                        </span>
                        <div className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-accent-gold/90 bg-accent-gold/5 px-2.5 py-0.5 rounded-sm border border-accent-gold/15">
                          <Calendar size={11} />
                          {milestone.year}
                        </div>
                      </div>

                      <p className="text-xs text-neutral-600 leading-relaxed font-light mb-4">
                        {milestone.description}
                      </p>

                      {/* Expandable-feeling subtle detailed panel */}
                      <p className="text-[11px] text-neutral-400 leading-relaxed font-light border-t border-neutral-200/60 pt-4 group-hover:text-neutral-600 transition-colors">
                        {milestone.details}
                      </p>
                    </motion.div>
                  </div>

                  {/* Centered Node */}
                  <div className="absolute left-4 md:left-1/2 top-8 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isSectionInView ? { scale: 1 } : {}}
                      transition={{ delay: idx * 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-5 h-5 rounded-full bg-white border-2 border-accent-gold flex items-center justify-center cursor-pointer relative group"
                    >
                      {/* Pulse Ring */}
                      <div className="absolute inset-0 rounded-full bg-accent-gold opacity-0 group-hover:opacity-100 group-hover:animate-ping pointer-events-none" />
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-gold transition-transform duration-300 group-hover:scale-125" />
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for layout balancing */}
                  <div className="hidden md:block w-[45%]" />
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
