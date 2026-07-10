import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { STATS, StatItem } from '../types';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';

function Counter({ value, trigger }: { value: string; trigger: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);
  const maxVal = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const duration = 2000; // 2 seconds animate
    const steps = 60;
    const increment = maxVal / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= maxVal) {
        setDisplayValue(maxVal);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [trigger, maxVal]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const [statsList, setStatsList] = useState<StatItem[]>(STATS);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const q = query(collection(db, 'stats'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: StatItem[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as any);
      });
      if (items.length > 0) {
        setStatsList(items);
      }
    }, (error) => {
      console.warn("Error streaming stats:", error);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section
      id="stats"
      ref={containerRef}
      className="relative py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden bg-neutral-50/50 border-y border-neutral-200/50"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Decorative Grid Lines */}
        <div className="absolute inset-y-0 left-1/4 w-[1px] bg-black/[0.03] pointer-events-none" />
        <div className="absolute inset-y-0 right-1/4 w-[1px] bg-black/[0.03] pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
          {statsList.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 rounded-sm relative group overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle top indicator hover lines */}
              <div className="absolute top-0 left-0 w-12 h-[1px] bg-accent-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="absolute bottom-0 right-0 w-12 h-[1px] bg-accent-cyan scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-300" />

              <div>
                {/* Tech ID Label */}
                <div className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase mb-4">
                  METRIC_STABLE_00{idx + 1}
                </div>

                {/* Number Counter */}
                <h3 className="font-syne text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-2 uppercase group-hover:text-accent-gold transition-colors duration-500">
                  <Counter value={stat.value} trigger={isInView} />
                </h3>

                {/* Subtitle Label */}
                <h4 className="font-display text-xs tracking-wider text-neutral-800 uppercase font-semibold mb-2">
                  {stat.label}
                </h4>
              </div>

              {/* Description */}
              <p className="text-[11px] text-neutral-500 leading-relaxed tracking-wide font-light mt-4">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

