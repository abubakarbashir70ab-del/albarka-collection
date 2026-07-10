import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth percentage counter
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Simulate non-linear luxury load speeds (fast at first, pauses slightly near 88%, then finishes elegantly)
      const increment = current < 40 ? 4 : current < 80 ? 2 : current < 95 ? 1 : 1;
      current += increment;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setShow(false);
          setTimeout(() => {
            onComplete();
          }, 800); // Allow fade out animation to finish
        }, 600);
      }
      setProgress(current);
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Luxury Background Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
    }> = [];

    // Initialize luxury gold/white particles
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.6 - 0.1, // Float upwards
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#090909';
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Reset if floated above screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        // Alternate subtle colors: gold or cyan tint
        const color = p.radius > 1.2 ? '201, 164, 91' : '0, 229, 255';
        ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${color}, ${p.alpha})`;
        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="loader-container"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-matte overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Particle background */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Luxury ambient glow */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-gold/5 blur-[120px] rounded-full pointer-events-none" />

          {/* Central Logo Container */}
          <div className="relative z-10 flex flex-col items-center max-w-lg px-6">
            <motion.div
              initial={{ letterSpacing: '0.4em', opacity: 0, y: 15 }}
              animate={{ letterSpacing: '0.2em', opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
              className="font-syne text-3xl md:text-5xl font-semibold tracking-[0.2em] text-white"
            >
              ALBARKA
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.5, y: 0 }}
              transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
              className="mt-2 font-display text-xs tracking-[0.4em] uppercase text-accent-gold font-light"
            >
              C O L L E C T I O N
            </motion.div>

            {/* Glowing animated line */}
            <div className="relative w-48 h-[1px] bg-white/10 mt-8 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-accent-gold"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
                style={{
                  boxShadow: '0 0 8px rgba(201, 164, 91, 0.8)',
                }}
              />
            </div>

            {/* Animated percentage counter */}
            <div className="mt-4 font-mono text-xs tracking-widest text-accent-gold/80">
              <span className="text-white/40">SYSTEM_BOOT // </span>
              {progress.toString().padStart(3, '0')}%
            </div>
          </div>

          {/* Tech/Luxury Footer Details */}
          <div className="absolute bottom-8 left-8 right-8 z-10 flex justify-between items-center font-mono text-[9px] text-white/30 tracking-widest uppercase pointer-events-none hidden md:flex">
            <div>DEPLOYMENT_TARGET: CLOUD_RUN</div>
            <div>STATUS: SECURE_LINK_INIT</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
