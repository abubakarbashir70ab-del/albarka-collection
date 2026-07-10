import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavigationProps {
  scrollY: number;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navigation({ scrollY, activeSection, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = scrollY > 50;
  const { cartCount, setIsCartOpen } = useCart();

  // Navigation Items with descriptive labels and target matching IDs
  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Albarka Group', id: 'division-group' },
    { label: 'Albarka Trading', id: 'division-trading' },
    { label: 'Albarka Capital', id: 'division-capital' },
    { label: 'Showcase', id: 'showcase' },
    { label: 'Collection', id: 'collection' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <motion.header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'py-3 border-b border-white/5 glass-nav' 
            : 'py-6 md:py-8 border-b border-transparent bg-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Brand Brand */}
          <button
            onClick={() => onNavigate('hero')}
            className="group flex flex-col items-start focus:outline-none text-left cursor-pointer"
          >
            <span className="font-syne text-lg md:text-xl font-bold tracking-[0.25em] text-neutral-900 transition-colors duration-300 group-hover:text-accent-gold">
              ALBARKA
            </span>
            <span className="font-display text-[9px] tracking-[0.4em] text-accent-gold/80 uppercase font-light transition-all duration-300 group-hover:tracking-[0.5em] group-hover:text-neutral-900">
              C O L L E C T I O N
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="relative py-2 font-display text-xs tracking-widest text-neutral-600 hover:text-neutral-900 font-medium uppercase transition-colors duration-300 focus:outline-none cursor-pointer"
                >
                  {item.label}
                  {/* Underline indicator */}
                  <span 
                    className={`absolute bottom-0 left-0 w-full h-[1px] bg-accent-gold origin-left transition-transform duration-500 ease-[0.16,1,0.3,1] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} 
                    style={{
                      transformOrigin: 'left',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)'
                    }}
                  />
                </button>
              );
            })}

            {/* Premium Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-all duration-300 border border-neutral-200 cursor-pointer flex items-center justify-center"
              aria-label="Open Cart"
            >
              <ShoppingBag size={14} className="text-accent-gold" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-cyan text-bg-matte text-[8px] font-bold font-mono rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Inquire Luxury Call to Action */}
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2 font-display text-[11px] tracking-widest text-bg-matte bg-accent-gold font-medium uppercase rounded-sm hover:bg-white hover:shadow-lg hover:shadow-accent-gold/10 transition-all duration-300 cursor-pointer"
            >
              INQUIRE
            </button>
          </nav>

          {/* Mobile Right Block (Including Cart Trigger on Mobile) */}
          <div className="flex items-center gap-4 lg:hidden">
            {/* Mobile Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 cursor-pointer"
              aria-label="Open Mobile Cart"
            >
              <ShoppingBag size={16} className="text-accent-gold" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-cyan text-bg-matte text-[8px] font-bold font-mono rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-800 hover:text-neutral-950 focus:outline-none p-1 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-30 bg-white/98 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Background elements */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-gold/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-cyan/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="flex flex-col items-center gap-6 z-10 w-full max-w-sm">
              <span className="font-display text-[10px] tracking-[0.4em] text-accent-gold uppercase font-light border-b border-neutral-100 pb-2 w-full text-center">
                NAV_PORTAL
              </span>
              
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    // delay navigation slightly to allow menu close transition to look clean
                    setTimeout(() => onNavigate(item.id), 250);
                  }}
                  className="font-syne text-xl md:text-2xl font-bold tracking-wider text-neutral-800 hover:text-accent-gold transition-colors duration-300 uppercase focus:outline-none py-1 w-full text-center cursor-pointer"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => onNavigate('contact'), 250);
                }}
                className="mt-6 w-full py-3.5 flex justify-center items-center gap-2 font-display text-xs tracking-[0.2em] text-white bg-neutral-900 font-semibold uppercase rounded-sm hover:bg-accent-gold hover:text-bg-matte transition-all duration-300 cursor-pointer"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: navItems.length * 0.08, duration: 0.5 }}
              >
                SECURE INTERVIEW
                <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
