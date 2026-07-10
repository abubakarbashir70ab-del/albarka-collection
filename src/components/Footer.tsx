import React from 'react';
import { ChevronUp, Github, Linkedin, Twitter, Globe, Compass } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
  onOpenAdmin?: () => void;
}

export default function Footer({ onBackToTop, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative z-10 bg-white border-t border-neutral-200/60 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Upper Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pb-12 mb-12 border-b border-neutral-200/60">
          
          {/* Column 1: Brand & Trademark */}
          <div className="md:col-span-2 flex flex-col justify-between items-start">
            <div className="flex flex-col items-start mb-6">
              <span className="font-syne text-lg font-bold tracking-[0.25em] text-neutral-900">
                ALBARKA
              </span>
              <span className="font-display text-[9px] tracking-[0.4em] text-accent-gold/80 uppercase font-light">
                C O L L E C T I O N
              </span>
            </div>
            
            <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-sm mb-6">
              A sovereign private investment ecosystem dedicating absolute quality to the real estate, trade logistics, and digital asset frontiers. Built for generational legacy preservation.
            </p>

            <div className="flex gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-sm bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={14} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-sm bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="Twitter Profile"
              >
                <Twitter size={14} />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-sm bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-500 hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300"
                aria-label="Github Repository"
              >
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Structural Divisions */}
          <div>
            <h4 className="font-display text-[10px] tracking-widest text-neutral-400 uppercase font-semibold mb-4">
              PORTAL_UNITS
            </h4>
            <ul className="space-y-2.5 text-xs font-light text-neutral-600">
              <li>
                <a href="#division-group" className="hover:text-accent-gold transition-colors duration-300 font-mono text-[10px] tracking-wider uppercase">
                  // ALBARKA_GROUP
                </a>
              </li>
              <li>
                <a href="#division-trading" className="hover:text-accent-cyan transition-colors duration-300 font-mono text-[10px] tracking-wider uppercase">
                  // ALBARKA_TRADING
                </a>
              </li>
              <li>
                <a href="#division-capital" className="hover:text-accent-amber transition-colors duration-300 font-mono text-[10px] tracking-wider uppercase">
                  // ALBARKA_CAPITAL
                </a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-neutral-950 transition-colors duration-300 font-mono text-[10px] tracking-wider uppercase">
                  // WEBGL_SHOWCASE
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Directory */}
          <div>
            <h4 className="font-display text-[10px] tracking-widest text-neutral-400 uppercase font-semibold mb-4">
              DIRECTORY
            </h4>
            <ul className="space-y-2.5 text-xs font-light text-neutral-600">
              <li>
                <a href="#about" className="hover:text-neutral-950 transition-colors duration-300 uppercase tracking-widest text-[10px] font-display">
                  ABOUT MANIFESTO
                </a>
              </li>
              <li>
                <a href="#stats" className="hover:text-neutral-950 transition-colors duration-300 uppercase tracking-widest text-[10px] font-display">
                  INSTITUTIONAL METRICS
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-neutral-950 transition-colors duration-300 uppercase tracking-widest text-[10px] font-display">
                  HISTORIC LEDGER
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-neutral-950 transition-colors duration-300 uppercase tracking-widest text-[10px] font-display">
                  SECURE CHANNELS
                </a>
              </li>
              {onOpenAdmin && (
                <li>
                  <button onClick={onOpenAdmin} className="hover:text-accent-gold transition-colors duration-300 uppercase tracking-widest text-[10px] font-display cursor-pointer text-left font-semibold border-t border-neutral-200/40 pt-2.5 mt-2 block w-full">
                    // ADMIN_PORTAL
                  </button>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Lower copyright bar with Back-to-Top trigger */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase text-center sm:text-left">
            © {currentYear} ALBARKA COLLECTION INC. ALL RIGHT SECURED. 
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> // </span> MAYFAIR & LONDON REVENUE CODES APPLY.
          </div>

          {/* Luxury Back to Top Button */}
          <button
            onClick={onBackToTop}
            className="group px-4 py-2 border border-neutral-200 hover:border-accent-gold/40 bg-neutral-50/50 hover:bg-accent-gold/5 flex items-center gap-2 font-mono text-[10px] tracking-widest text-neutral-500 hover:text-accent-gold uppercase rounded-sm transition-all duration-300 cursor-pointer"
          >
            BACK_TO_TOP
            <ChevronUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
