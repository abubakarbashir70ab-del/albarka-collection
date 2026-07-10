import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'motion/react';

import { CartProvider } from './context/CartContext';
import Cart from './components/Cart';
import Loader from './components/Loader';
import Navigation from './components/Navigation';
import CanvasScene from './components/CanvasScene';
import Hero from './components/Hero';
import About from './components/About';
import Divisions from './components/Divisions';
import Innovation from './components/Innovation';
import Products from './components/Products';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoaded, setIsLoaded] = useState(false);
  const [lenisRef, setLenisRef] = useState<Lenis | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // 1. Initialize Lenis Smooth Scroll Engine
  useEffect(() => {
    if (!isLoaded) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Silk-smooth cubic bezier
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    setLenisRef(lenis);

    const scrollHandler = (e: any) => {
      setScrollY(e.scroll);
    };

    lenis.on('scroll', scrollHandler);

    // Sync Lenis with requestAnimationFrame
    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.off('scroll', scrollHandler);
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, [isLoaded]);

  // 2. Track Active Section using IntersectionObserver
  useEffect(() => {
    if (!isLoaded) return;

    const sectionIds = [
      'hero',
      'about',
      'division-group',
      'division-trading',
      'division-capital',
      'showcase',
      'collection',
      'contact'
    ];

    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          root: null,
          threshold: id === 'hero' ? 0.6 : 0.25, // Hero matches on higher threshold for exact feel
        }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, [isLoaded]);

  // 3. Navigation Anchor Click Handler
  const handleNavigate = (sectionId: string) => {
    // If navigating to divisions, scroll to the corresponding divisions card
    let targetId = sectionId;
    if (sectionId === 'division-group' || sectionId === 'division-trading' || sectionId === 'division-capital') {
      targetId = 'divisions';
    }

    const element = document.getElementById(targetId);
    if (element) {
      if (lenisRef) {
        // Offset to keep navigation headers visible comfortably
        lenisRef.scrollTo(element, { offset: -90, duration: 1.5 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }

      // If user clicked a division specifically, find the target division card and click it programmatically to activate detail panel
      if (sectionId.startsWith('division-')) {
        const divisionId = sectionId.replace('division-', '');
        setTimeout(() => {
          const divCard = document.getElementById(`division-${divisionId}`);
          if (divCard) {
            divCard.click();
          }
        }, 1200);
      }
    }
  };

  return (
    <CartProvider>
      <div className="relative bg-white text-neutral-900 min-h-screen overflow-hidden">
        {/* Loading Screen */}
        <Loader onComplete={() => setIsLoaded(true)} />

        {isLoaded && (
          <div className="relative min-h-screen w-full">
            {/* Ambient Lighting Gradients & Mesh Pattern for Frosted Glass Refraction */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              {/* Fine grid dot overlay */}
              <div className="absolute inset-0 mesh-dot-grid opacity-30" />
              
              {/* Glowing blur orbs */}
              <div className="absolute top-[5%] right-[-10%] w-[600px] h-[600px] bg-[#C9A45B] opacity-[0.08] rounded-full blur-[140px]" />
              <div className="absolute top-[35%] left-[-15%] w-[700px] h-[700px] bg-[#00E5FF] opacity-[0.05] rounded-full blur-[160px] animate-pulse" style={{ animationDuration: '15s' }} />
              <div className="absolute top-[65%] right-[-15%] w-[600px] h-[600px] bg-[#FFB347] opacity-[0.05] rounded-full blur-[140px]" />
              <div className="absolute bottom-[2%] left-[-10%] w-[550px] h-[550px] bg-[#C9A45B] opacity-[0.06] rounded-full blur-[130px]" />
            </div>

            {/* Sticky Luxury Nav */}
            <Navigation
              scrollY={scrollY}
              activeSection={activeSection}
              onNavigate={handleNavigate}
            />

            {/* Slide-out Cart Sidebar */}
            <Cart />

            {/* Immersive 3D WebGL Canvas Backdrop */}
            <CanvasScene scrollY={scrollY} />

            {/* Interactive HTML content pages */}
            <main className="relative z-10">
              {/* Hero Section */}
              <Hero onScrollToDiscover={() => handleNavigate('about')} />

              {/* About Section */}
              <About />

              {/* Divisions Section */}
              <Divisions />

              {/* Showcase */}
              <Innovation />

              {/* Luxury Product Capsule Collection */}
              <Products />

              {/* Luxury Stats Counter */}
              <Stats />

              {/* Historic Timeline */}
              <Timeline />

              {/* Testimonials */}
              <Testimonials />

              {/* Secure Contact Portal */}
              <Contact />
            </main>

            {/* Footer Component */}
            <Footer 
              onBackToTop={() => handleNavigate('hero')} 
              onOpenAdmin={() => setIsAdminOpen(true)}
            />

            {/* Admin Dashboard Overlay */}
            <AnimatePresence>
              {isAdminOpen && (
                <AdminDashboard onClose={() => setIsAdminOpen(false)} />
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </CartProvider>
  );
}
