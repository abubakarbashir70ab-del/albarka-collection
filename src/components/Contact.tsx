import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    tier: 'Institutional ($1M+)',
    message: '',
  });

  const [activeField, setActiveField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsLoading(true);
    try {
      await addDoc(collection(db, 'contacts'), {
        name: formState.name,
        email: formState.email,
        tier: formState.tier,
        message: formState.message || '',
        createdAt: serverTimestamp(),
      });
      setIsLoading(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', tier: 'Institutional ($1M+)', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000); // clear after 5s
    } catch (error) {
      console.error("Error transmitting secure ledger entry: ", error);
      setIsLoading(false);
      handleFirestoreError(error, OperationType.CREATE, 'contacts');
    }
  };

  const investmentTiers = [
    'Retail Preferred ($100k+)',
    'Institutional ($1M+)',
    'Sovereign / Corporate Portfolio',
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 z-10 overflow-hidden"
    >
      {/* Decorative vertical lines */}
      <div className="absolute inset-y-0 left-[25%] w-[1px] bg-black/[0.03] pointer-events-none hidden lg:block" />
      <div className="absolute inset-y-0 right-[25%] w-[1px] bg-black/[0.03] pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        
        {/* Left Column: Contact Details / Brand Message */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase block mb-3">
              // CORPORATE_INTAKE
            </span>
            <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] uppercase mb-8">
              Initiate <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-neutral-900">
                Dialogue.
              </span>
            </h2>

            <p className="text-neutral-600 font-light text-sm md:text-base leading-relaxed mb-12 max-w-sm">
              We operate exclusively through bespoke invitation and curated private briefings. Complete the secure ledger intake to arrange a private conference with our board.
            </p>

            {/* Direct Contact Anchors */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-neutral-600 hover:text-neutral-950 transition-colors duration-300">
                <div className="w-10 h-10 rounded-sm bg-neutral-100 flex items-center justify-center border border-neutral-200/60">
                  <Mail size={16} className="text-accent-gold" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase block">EMAIL</span>
                  <a href="mailto:abubakarbashir70.Ab@gmail.com" className="text-xs font-mono tracking-wider">
                    abubakarbashir70.Ab@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-neutral-600 hover:text-neutral-950 transition-colors duration-300">
                <div className="w-10 h-10 rounded-sm bg-neutral-100 flex items-center justify-center border border-neutral-200/60">
                  <Phone size={16} className="text-accent-gold" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase block">TELEPHONE</span>
                  <span className="text-xs font-mono tracking-wider">+44 (0) 20 7946 0192</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-neutral-600 hover:text-neutral-950 transition-colors duration-300">
                <div className="w-10 h-10 rounded-sm bg-neutral-100 flex items-center justify-center border border-neutral-200/60">
                  <MapPin size={16} className="text-accent-gold" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase block">HEADQUARTERS</span>
                  <span className="text-xs font-mono tracking-wider uppercase">MAYFAIR, LONDON, W1K</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 font-mono text-[9px] text-neutral-400 tracking-widest uppercase hidden lg:block">
            SECURITY // ENCRYPTED_TLS_1.3
          </div>
        </div>

        {/* Right Column: Secure Form Interface */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 md:p-12 rounded-sm relative h-full flex flex-col justify-between">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-8 h-full flex flex-col justify-between"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-8">
                    {/* Input: Full Name */}
                    <div className="relative border-b border-neutral-200 pb-2">
                      <label 
                        className={`absolute left-0 transition-all duration-300 font-mono tracking-widest text-[10px] uppercase pointer-events-none ${
                          activeField === 'name' || formState.name 
                            ? '-top-6 text-accent-gold' 
                            : 'top-1.5 text-neutral-400'
                        }`}
                      >
                        FULL_NAME // INDIVIDUAL
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        onFocus={() => setActiveField('name')}
                        onBlur={() => setActiveField(null)}
                        className="w-full bg-transparent text-sm text-neutral-800 focus:outline-none pt-2 font-light tracking-wide placeholder-transparent"
                      />
                    </div>

                    {/* Input: Corporate Email */}
                    <div className="relative border-b border-neutral-200 pb-2">
                      <label 
                        className={`absolute left-0 transition-all duration-300 font-mono tracking-widest text-[10px] uppercase pointer-events-none ${
                          activeField === 'email' || formState.email 
                            ? '-top-6 text-accent-gold' 
                            : 'top-1.5 text-neutral-400'
                        }`}
                      >
                        SECURE_EMAIL // CORRESPONDENCE
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        onFocus={() => setActiveField('email')}
                        onBlur={() => setActiveField(null)}
                        className="w-full bg-transparent text-sm text-neutral-800 focus:outline-none pt-2 font-light tracking-wide placeholder-transparent"
                      />
                    </div>

                    {/* Select: Investment Tier */}
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase block mb-1">
                        SELECT_ASSET_THRESHOLD // PRIVATE_PLACEMENT
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {investmentTiers.map((tier) => {
                          const isSelected = formState.tier === tier;
                          return (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => setFormState({ ...formState, tier })}
                              className={`py-3 px-4 border text-[10px] font-mono tracking-wider rounded-sm uppercase text-center transition-all duration-300 cursor-pointer ${
                                isSelected
                                  ? 'border-accent-gold bg-accent-gold/5 text-accent-gold'
                                  : 'border-neutral-200/60 hover:border-neutral-300 bg-neutral-50/50 text-neutral-600'
                              }`}
                            >
                              {tier}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Input: Message */}
                    <div className="relative border-b border-neutral-200 pb-2">
                      <label 
                        className={`absolute left-0 transition-all duration-300 font-mono tracking-widest text-[10px] uppercase pointer-events-none ${
                          activeField === 'message' || formState.message 
                            ? '-top-6 text-accent-gold' 
                            : 'top-1.5 text-neutral-400'
                        }`}
                      >
                        MEMORANDUM // OUTLINE_OF_INTENT
                      </label>
                      <textarea
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        onFocus={() => setActiveField('message')}
                        onBlur={() => setActiveField(null)}
                        className="w-full bg-transparent text-sm text-neutral-800 focus:outline-none pt-2 font-light tracking-wide resize-none placeholder-transparent"
                      />
                    </div>
                  </div>

                  {/* Submission Glow Button */}
                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-accent-gold text-white font-display text-[11px] font-semibold tracking-[0.3em] uppercase rounded-sm hover:shadow-xl hover:shadow-accent-gold/20 hover:bg-neutral-900 transition-all duration-500 cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden group"
                    >
                      {isLoading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-bg-matte border-t-transparent rounded-full animate-spin" />
                          VERIFYING_SECURE_LINK...
                        </>
                      ) : (
                        <>
                          TRANSMIT_INTENT
                          <Send size={12} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-prompt"
                  className="flex flex-col items-center justify-center text-center py-20 h-full"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    className="w-16 h-16 rounded-full bg-accent-gold/10 border border-accent-gold flex items-center justify-center text-accent-gold mb-6"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>

                  <h3 className="font-syne text-2xl font-bold tracking-wide text-neutral-900 uppercase mb-4">
                    TRANSMISSION // SECURE
                  </h3>
                  
                  <p className="text-neutral-600 font-light text-xs md:text-sm leading-relaxed max-w-xs mb-8">
                    Your institutional memorandum has been recorded into the private ledger. An executive associate will establish contact shortly.
                  </p>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 border border-neutral-200 hover:border-neutral-400 font-mono text-[9px] tracking-widest text-neutral-500 hover:text-neutral-800 uppercase rounded-sm transition-colors cursor-pointer"
                  >
                    RESET_LEDGER
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
