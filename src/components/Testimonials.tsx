import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS, Testimonial } from '../types';
import { Quote } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';

export default function Testimonials() {
  const [testimonialsList, setTestimonialsList] = useState<Testimonial[]>(TESTIMONIALS);

  useEffect(() => {
    const q = query(collection(db, 'testimonials'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Testimonial[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as any);
      });
      if (items.length > 0) {
        setTestimonialsList(items);
      }
    }, (error) => {
      console.warn("Error streaming testimonials:", error);
    });
    return () => unsubscribe();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden bg-neutral-50/50 border-t border-neutral-200/50"
    >
      {/* Background Soft Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-gold/[0.01] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase block mb-3">
            // INVESTOR_FEEDBACK
          </span>
          <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] uppercase">
            Sovereign Trust. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-neutral-900 to-neutral-900">
              Shared Legacy.
            </span>
          </h2>
          <div className="w-16 h-[1px] bg-accent-gold mt-6" />
        </div>

        {/* Testimonial Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {testimonialsList.map((t, idx) => (

            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -4, borderColor: 'rgba(201, 164, 91, 0.3)' }}
              className="glass-panel p-8 md:p-10 rounded-sm relative flex flex-col justify-between group transition-all duration-300 shadow-xl"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 text-black/5 group-hover:text-accent-gold/10 transition-colors duration-500">
                <Quote size={40} />
              </div>

              <div>
                {/* Quote Content */}
                <p className="text-sm text-neutral-700 leading-relaxed font-light italic mb-8 relative z-10">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-neutral-200/60 pt-6 mt-4">
                {/* Initials Avatar */}
                <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center font-display text-xs font-semibold text-accent-gold group-hover:bg-accent-gold/10 transition-all">
                  {t.avatarLetter}
                </div>
                
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                    {t.author}
                  </h4>
                  <p className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase mt-0.5">
                    {t.role}, <span className="text-accent-gold/70">{t.company}</span>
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
