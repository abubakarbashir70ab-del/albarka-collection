import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { ChevronRight, ArrowRight, ShieldCheck, Filter, ShoppingBag, CheckCircle2, Sparkles } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { PRODUCTS_DATA, Product } from '../types';

export default function Products() {
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS_DATA);
  const [activeCategory, setActiveCategory] = useState<'all' | 'textiles' | 'apparel' | 'home' | 'luggage' | 'rugs'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as Product);
      });
      if (items.length > 0) {
        setProductsList(items);
      }
    }, (error) => {
      console.warn("Error streaming products:", error);
    });
    return () => unsubscribe();
  }, []);

  const categories = [
    { id: 'all', label: 'All Artifacts' },
    { id: 'luggage', label: 'Artisan Bags' },
    { id: 'textiles', label: 'Premium Textiles' },
    { id: 'home', label: 'Warm Bedding' },
    { id: 'apparel', label: 'Cold-Weather Wear' },
    { id: 'rugs', label: 'Heritage Rugs' },
  ] as const;

  const filteredProducts = activeCategory === 'all'
    ? productsList
    : productsList.filter(p => p.category === activeCategory);


  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section
      id="collection"
      className="relative min-h-screen py-20 md:py-28 px-6 md:px-12 z-10 overflow-hidden bg-white"
    >
      {/* Abstract light rays background */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-accent-gold/[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-accent-cyan/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading (Reduced size slightly for elegant balance) */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-[0.4em] text-accent-gold uppercase block mb-3">
              // THE_E_COMMERCE_COLLECTION
            </span>
            <h2 className="font-syne text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.15] uppercase">
              Luxury Capsule <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-neutral-900 to-accent-cyan">
                And Masterpieces.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-600 text-xs md:text-sm font-light leading-relaxed">
            Curated premium products from our premium physical portfolios. Select items to add them to your secure shopping cart. Delivery across major global hubs.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center gap-3 mb-10 pb-4 border-b border-neutral-200/60">
          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase mr-4 flex items-center gap-1.5">
            <Filter size={10} className="text-accent-gold" />
            FILTER_SYSTEM:
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 font-display text-[9px] tracking-widest uppercase transition-all duration-300 rounded-full border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-accent-gold text-white border-accent-gold font-medium shadow-md shadow-accent-gold/15'
                    : 'bg-neutral-50 border-neutral-200/60 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                key={product.id}
                id={`product-${product.id}`}
                className="glass-panel group rounded-sm flex flex-col justify-between overflow-hidden relative cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Image and Badge Container */}
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-100 border-b border-neutral-200/60">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 saturate-75 group-hover:brightness-100 group-hover:saturate-100"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                  {/* Highlights Badge */}
                  {product.highlight && (
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-accent-gold/90 text-white font-mono text-[7px] tracking-widest uppercase rounded-sm font-semibold shadow-md">
                      {product.highlight}
                    </span>
                  )}

                  {/* Category Indicator Tag */}
                  <span className="absolute bottom-3 left-3 font-mono text-[7px] tracking-widest text-neutral-500 uppercase bg-white/80 px-2 py-0.5 rounded-sm border border-neutral-200">
                    {product.category}
                  </span>
                </div>

                {/* Info Container */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title (Slightly reduced for neat layout) */}
                    <h3 className="font-syne text-sm font-bold tracking-wide text-neutral-800 uppercase mb-1.5 group-hover:text-accent-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    <p className="text-neutral-500 font-light text-[11px] leading-relaxed line-clamp-2 mb-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing and Action Footer */}
                  <div className="pt-3 border-t border-neutral-200/60 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[7px] text-neutral-400 tracking-widest block uppercase">
                        RESERVE_VALUE //
                      </span>
                      <span className="font-mono text-xs font-semibold text-accent-cyan tracking-wider">
                        {formatNaira(product.priceNaira)}
                      </span>
                    </div>

                    <div className="flex gap-1.5">
                      {/* Direct Buy Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({
                            id: product.id,
                            name: product.name,
                            category: product.category,
                            priceNaira: product.priceNaira,
                            imageUrl: product.imageUrl
                          });
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-sm bg-accent-gold/10 hover:bg-accent-gold text-accent-gold hover:text-white transition-all duration-300 border border-accent-gold/20 font-mono text-[9px] tracking-widest uppercase font-semibold cursor-pointer"
                      >
                        <ShoppingBag size={10} />
                        ADD_CART
                      </button>

                      {/* Detail Link Button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="flex items-center justify-center p-1.5 rounded-sm bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 transition-all duration-300 border border-neutral-200"
                      >
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/85 backdrop-blur-md">
              <div className="absolute inset-0" onClick={() => setSelectedProduct(null)} />

              <motion.div
                initial={{ opacity: 0, scale: 0.93, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93, y: 10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel w-full max-w-2xl rounded-sm overflow-hidden relative z-10 grid grid-cols-1 md:grid-cols-2 shadow-2xl border border-neutral-200/60 glow-gold"
              >
                {/* Dismiss button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-white/85 hover:bg-neutral-100 text-neutral-600 hover:text-neutral-950 rounded-full transition-colors cursor-pointer border border-neutral-200 font-mono text-xs"
                >
                  ✕
                </button>

                {/* Left Side: Product Image */}
                <div className="relative aspect-square md:aspect-auto h-48 md:h-full bg-neutral-100 border-b md:border-b-0 md:border-r border-neutral-200/60">
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-90 saturate-85"
                  />
                  {selectedProduct.highlight && (
                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-accent-gold text-white font-mono text-[8px] tracking-widest uppercase rounded-sm font-semibold">
                      {selectedProduct.highlight}
                    </span>
                  )}
                </div>

                {/* Right Side: Specifications and details */}
                <div className="p-6 md:p-8 flex flex-col justify-between bg-white/95">
                  <div>
                    <span className="font-mono text-[8px] tracking-[0.25em] text-accent-gold uppercase block mb-2">
                      // {selectedProduct.category.toUpperCase()}_SPECIFICATION
                    </span>
                    <h3 className="font-syne text-lg md:text-xl font-bold tracking-wide text-neutral-900 uppercase mb-3 leading-tight">
                      {selectedProduct.name}
                    </h3>
                    
                    <p className="text-neutral-600 font-light text-[11px] md:text-xs leading-relaxed mb-5">
                      {selectedProduct.description}
                    </p>

                    {/* Features checklist */}
                    <div className="space-y-2 mb-5">
                      <span className="font-mono text-[8px] tracking-wider text-neutral-400 block uppercase">
                        CRAFT_DETAILS // CERTIFIED_METRICS
                      </span>
                      {selectedProduct.features.map((feat, idx) => (
                        <div key={idx} className="flex gap-2 items-start">
                          <span className="w-1 h-1 rounded-full bg-accent-gold/80 mt-1.5" />
                          <span className="text-[11px] text-neutral-700 font-mono tracking-wide">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Call to Action */}
                  <div className="pt-4 border-t border-neutral-200/60">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <span className="font-mono text-[8px] text-neutral-400 tracking-widest block uppercase">
                          OFFICIAL_PRICE_NGN //
                        </span>
                        <span className="font-mono text-base font-bold text-accent-cyan tracking-wider">
                          {formatNaira(selectedProduct.priceNaira)}
                        </span>
                      </div>
                      <span className="font-mono text-[8px] text-neutral-400 tracking-widest uppercase flex items-center gap-1">
                        <ShieldCheck size={11} className="text-accent-gold" />
                        SECURED_TRANS
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        addToCart({
                          id: selectedProduct.id,
                          name: selectedProduct.name,
                          category: selectedProduct.category,
                          priceNaira: selectedProduct.priceNaira,
                          imageUrl: selectedProduct.imageUrl
                        });
                        setSelectedProduct(null);
                      }}
                      className="w-full py-2.5 flex items-center justify-center gap-2 bg-accent-gold text-white font-display text-[9px] tracking-widest uppercase font-semibold rounded-sm hover:bg-neutral-900 hover:text-white transition-all duration-300 cursor-pointer"
                    >
                      ADD TO SECURE SHOPPING CART
                      <ArrowRight size={11} />
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
