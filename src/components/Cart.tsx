import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart, OrderDetails, CartItem } from '../context/CartContext';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Truck, Sparkles, CheckCircle2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

export default function Cart() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    clearCart,
    recentOrder,
    setRecentOrder,
    checkoutStatus,
    setCheckoutStatus
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details'>('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    deliveryMethod: 'secured' // secured | express
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const deliveryFee = formData.deliveryMethod === 'secured' ? 1500 : 4500;
  const luxuryTax = Math.round(cartSubtotal * 0.05); // 5% local VAT/levy
  const grandTotal = cartSubtotal + deliveryFee + luxuryTax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (formData.phone.length < 10) {
      errors.phone = 'Please provide a valid contact number';
    }
    if (!formData.address.trim()) errors.address = 'Luxury delivery address is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setCheckoutStatus('checking-out');

    try {
      const generatedOrderId = 'ABK-' + Math.floor(100000 + Math.random() * 900000);
      const order: OrderDetails = {
        id: generatedOrderId,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        customerAddress: formData.address,
        deliveryMethod: formData.deliveryMethod === 'secured' ? 'Albarka Private Transit' : 'Veloq Premium Air Cargo',
        items: [...cart],
        subtotal: cartSubtotal,
        deliveryFee,
        luxuryTax,
        total: grandTotal
      };

      // Save order to Firestore
      await setDoc(doc(db, 'orders', generatedOrderId), {
        ...order,
        createdAt: new Date(),
      });

      setRecentOrder(order);
      setCheckoutStatus('success');
      clearCart();
      setCheckoutStep('cart');
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        deliveryMethod: 'secured'
      });
    } catch (error) {
      console.error("Error creating luxury order in Firestore: ", error);
      handleFirestoreError(error, OperationType.WRITE, `orders`);
    }
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      {/* Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-neutral-900/40 backdrop-blur-md cursor-pointer"
              onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar content container */}
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-screen max-w-md bg-white border-l border-neutral-200/60 shadow-2xl relative flex flex-col"
              >
                {/* Header */}
                <div className="px-6 py-5 border-b border-neutral-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={18} className="text-accent-gold" />
                    <span className="font-mono text-xs tracking-widest text-neutral-950 uppercase font-bold">
                      {checkoutStep === 'cart' ? 'SHOPPING_CART' : 'SECURE_CHECKOUT'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutStep('cart');
                    }}
                    className="p-1 rounded-full text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100 transition-all cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Main scrollable body */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                  {checkoutStatus === 'checking-out' ? (
                    /* Loading State */
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="relative mb-6">
                        <div className="w-16 h-16 rounded-full border-2 border-accent-gold/20 border-t-accent-gold animate-spin" />
                        <Sparkles className="absolute inset-0 m-auto text-accent-gold animate-pulse" size={20} />
                      </div>
                      <h4 className="font-syne text-lg font-bold text-neutral-900 uppercase mb-2">
                        Clearing Secure Vault
                      </h4>
                      <p className="text-neutral-500 text-xs max-w-xs leading-relaxed font-light font-mono">
                        Validating authentic reserves and processing elite sovereign logistics routing...
                      </p>
                    </div>
                  ) : cart.length === 0 && checkoutStep === 'cart' ? (
                    /* Empty Cart State */
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="p-4 bg-neutral-100 rounded-full mb-4 text-neutral-400">
                        <ShoppingBag size={36} />
                      </div>
                      <h4 className="font-syne text-sm font-bold text-neutral-900 uppercase mb-1">
                        Your luxury chest is empty
                      </h4>
                      <p className="text-neutral-500 text-xs max-w-xs leading-relaxed font-light mb-6">
                        Explore our ultra-premium sovereign products capsule and add rare masterpieces to your order.
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="px-6 py-2.5 bg-accent-gold text-white font-display text-[10px] tracking-widest uppercase font-semibold rounded-sm hover:bg-neutral-900 transition-all cursor-pointer"
                      >
                        BROWSE COLLECTION
                      </button>
                    </div>
                  ) : checkoutStep === 'cart' ? (
                    /* Cart Summary Step */
                    <div className="space-y-6">
                      <div className="space-y-4">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 p-4 rounded-sm bg-neutral-50/50 border border-neutral-200/60 hover:border-neutral-300 transition-all duration-300"
                          >
                            {/* Product Thumb */}
                            <div className="w-16 h-16 rounded-sm overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover filter brightness-90 saturate-75"
                              />
                            </div>

                            {/* Details */}
                            <div className="flex-1 flex flex-col justify-between min-w-0">
                              <div>
                                <h5 className="font-syne text-xs font-bold text-neutral-800 uppercase tracking-wide truncate">
                                  {item.name}
                                </h5>
                                <span className="font-mono text-[9px] text-neutral-400 tracking-widest uppercase block mt-0.5">
                                  {item.category}
                                </span>
                              </div>

                              <div className="flex items-center justify-between mt-2">
                                {/* Quantity Adjuster */}
                                <div className="flex items-center gap-1.5 bg-neutral-100 rounded-sm p-1 border border-neutral-200">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="p-1 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 rounded-sm transition-colors cursor-pointer"
                                  >
                                    <Minus size={10} />
                                  </button>
                                  <span className="font-mono text-xs font-semibold text-neutral-800 px-1.5">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 hover:bg-neutral-200 text-neutral-600 hover:text-neutral-900 rounded-sm transition-colors cursor-pointer"
                                  >
                                    <Plus size={10} />
                                  </button>
                                </div>

                                {/* Price / Remove */}
                                <div className="flex items-center gap-3">
                                  <span className="font-mono text-xs font-semibold text-accent-cyan">
                                    {formatNaira(item.priceNaira * item.quantity)}
                                  </span>
                                  <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-neutral-400 hover:text-accent-gold transition-colors cursor-pointer"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Checkout Details Form */
                    <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                      <div className="space-y-4">
                        <span className="font-mono text-[9px] tracking-widest text-accent-gold uppercase block">
                          // LOGISTICS_&_BILLING_PROFILE
                        </span>

                        {/* Customer Name */}
                        <div>
                          <label className="block font-mono text-[9px] tracking-wider text-neutral-500 uppercase mb-1.5">
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. Aliko Abubakar"
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-sm font-sans text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-colors"
                          />
                          {formErrors.name && (
                            <span className="font-mono text-[9px] text-accent-amber mt-1 block">
                              {formErrors.name}
                            </span>
                          )}
                        </div>

                        {/* Customer Email */}
                        <div>
                          <label className="block font-mono text-[9px] tracking-wider text-neutral-500 uppercase mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="e.g. info@albarka.com"
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-sm font-sans text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-colors"
                          />
                          {formErrors.email && (
                            <span className="font-mono text-[9px] text-accent-amber mt-1 block">
                              {formErrors.email}
                            </span>
                          )}
                        </div>

                        {/* Customer Phone */}
                        <div>
                          <label className="block font-mono text-[9px] tracking-wider text-neutral-500 uppercase mb-1.5">
                            Phone Number (Naira Verified)
                          </label>
                          <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. +234 803 123 4567"
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-sm font-sans text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-colors"
                          />
                          {formErrors.phone && (
                            <span className="font-mono text-[9px] text-accent-amber mt-1 block">
                              {formErrors.phone}
                            </span>
                          )}
                        </div>

                        {/* Delivery Address */}
                        <div>
                          <label className="block font-mono text-[9px] tracking-wider text-neutral-500 uppercase mb-1.5">
                            Delivery Address
                          </label>
                          <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder="Detailed address in Jos (e.g. Rayfield, Anglo-Jos, Millionaires Quarters, Bukuru) or other states in Nigeria"
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-sm font-sans text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-colors resize-none"
                          />
                          {formErrors.address && (
                            <span className="font-mono text-[9px] text-accent-amber mt-1 block">
                              {formErrors.address}
                            </span>
                          )}
                        </div>

                        {/* Delivery Method Selector */}
                        <div className="space-y-2 pt-2">
                          <label className="block font-mono text-[9px] tracking-wider text-neutral-500 uppercase mb-1">
                            Logistics & Delivery Channel
                          </label>
                          
                          {/* Option 1: Secured Transit */}
                          <div
                            onClick={() => setFormData(prev => ({ ...prev, deliveryMethod: 'secured' }))}
                            className={`p-3 border rounded-sm flex items-center justify-between cursor-pointer transition-all ${
                              formData.deliveryMethod === 'secured'
                                ? 'border-accent-gold bg-accent-gold/[0.03]'
                                : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <ShieldCheck size={16} className={formData.deliveryMethod === 'secured' ? 'text-accent-gold' : 'text-neutral-400'} />
                              <div>
                                <span className="font-syne text-[10px] font-bold text-neutral-800 block uppercase tracking-wide">
                                  Albarka Local Delivery (Within Jos)
                                </span>
                                <span className="text-[9px] font-mono text-neutral-500 block mt-0.5">
                                  Fast home or office dispatcher within Jos town limits
                                </span>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-semibold text-accent-cyan">
                              {formatNaira(1500)}
                            </span>
                          </div>

                          {/* Option 2: Express Air Cargo */}
                          <div
                            onClick={() => setFormData(prev => ({ ...prev, deliveryMethod: 'express' }))}
                            className={`p-3 border rounded-sm flex items-center justify-between cursor-pointer transition-all ${
                              formData.deliveryMethod === 'express'
                                ? 'border-accent-cyan bg-accent-cyan/[0.03]'
                                : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Truck size={16} className={formData.deliveryMethod === 'express' ? 'text-accent-cyan' : 'text-neutral-400'} />
                              <div>
                                <span className="font-syne text-[10px] font-bold text-neutral-800 block uppercase tracking-wide">
                                  Plateau Regional Courier (Outside Jos)
                                </span>
                                <span className="text-[9px] font-mono text-neutral-500 block mt-0.5">
                                  Reliable courier partners delivering across other states
                                </span>
                              </div>
                            </div>
                            <span className="font-mono text-xs font-semibold text-accent-cyan">
                              {formatNaira(4500)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                </div>

                {/* Footer Drawer Block (Summary and Action CTA) */}
                {cart.length > 0 && checkoutStatus !== 'checking-out' && (
                  <div className="p-6 bg-neutral-50 border-t border-neutral-200 space-y-4">
                    {/* Invoice Pricing Breakdown */}
                    <div className="space-y-2">
                      <div className="flex justify-between font-mono text-[10px] text-neutral-500 tracking-wider">
                        <span>SUBTOTAL:</span>
                        <span className="text-neutral-800 font-medium">{formatNaira(cartSubtotal)}</span>
                      </div>
                      
                      {checkoutStep === 'details' && (
                        <>
                          <div className="flex justify-between font-mono text-[10px] text-neutral-500 tracking-wider">
                            <span>DELIVERY LOGISTICS:</span>
                            <span className="text-neutral-800 font-medium">{formatNaira(deliveryFee)}</span>
                          </div>
                          <div className="flex justify-between font-mono text-[10px] text-neutral-500 tracking-wider">
                            <span>VAT (5%):</span>
                            <span className="text-neutral-800 font-medium">{formatNaira(luxuryTax)}</span>
                          </div>
                        </>
                      )}

                      <div className="h-[1px] bg-neutral-200 my-1" />
                      <div className="flex justify-between items-end">
                        <span className="font-syne text-[11px] font-bold text-accent-gold uppercase tracking-widest">
                          GRAND_ESTIMATE:
                        </span>
                        <span className="font-mono text-base font-bold text-accent-cyan">
                          {formatNaira(checkoutStep === 'details' ? grandTotal : cartSubtotal)}
                        </span>
                      </div>
                    </div>

                    {/* Next Action Button */}
                    {checkoutStep === 'cart' ? (
                      <button
                        onClick={() => setCheckoutStep('details')}
                        className="w-full py-3 bg-accent-gold text-white font-display text-[10px] tracking-widest uppercase font-semibold rounded-sm hover:bg-neutral-900 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        PROCEED TO SECURE CHECKOUT
                        <ArrowRight size={12} />
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep('cart')}
                          className="py-3 border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 font-display text-[9px] tracking-widest uppercase rounded-sm transition-colors cursor-pointer"
                        >
                          BACK TO CHEST
                        </button>
                        <button
                          type="button"
                          onClick={handleCheckoutSubmit}
                          className="py-3 bg-accent-gold text-white font-display text-[9px] tracking-widest uppercase font-bold rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer flex items-center justify-center gap-1"
                        >
                          PLACE LUXURY ORDER
                          <ShieldCheck size={12} />
                        </button>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-1.5 text-[8px] font-mono text-neutral-400 uppercase tracking-widest pt-1">
                      <ShieldCheck size={10} className="text-accent-gold" />
                      128-Bit Imperial End-To-End Security Certified
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Certificate Invoice overlay (Absolute Masterpiece design) */}
      <AnimatePresence>
        {recentOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel w-full max-w-xl p-8 md:p-12 rounded-sm relative border-t-4 border-accent-gold shadow-2xl overflow-hidden bg-white glow-gold"
            >
              {/* Golden circular radial flare */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-accent-gold/[0.03] blur-[100px] rounded-full pointer-events-none" />

              {/* Verified seal icon */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-14 h-14 rounded-full bg-accent-gold/10 border border-accent-gold/25 flex items-center justify-center text-accent-gold mb-4 animate-pulse">
                  <CheckCircle2 size={24} />
                </div>
                <span className="font-mono text-[9px] tracking-[0.4em] text-accent-gold uppercase block mb-1">
                  OFFICIAL_CERTIFICATE_OF_PURCHASE
                </span>
                <h3 className="font-syne text-xl md:text-2xl font-extrabold text-neutral-900 uppercase tracking-wide">
                  Order Successfully Cleared
                </h3>
                <p className="text-neutral-500 text-[10px] font-mono mt-1">
                  SECURE_INVOICE_ID: <span className="text-neutral-900">{recentOrder.id}</span>
                </p>
              </div>

              {/* Receipt Summary details */}
              <div className="space-y-6 text-xs text-neutral-600 border-t border-b border-neutral-200/60 py-6 font-mono">
                {/* Meta details */}
                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                  <div>
                    <span className="text-[9px] text-neutral-400 block uppercase tracking-wider">Acquirer Profile:</span>
                    <span className="text-neutral-800 font-medium block">{recentOrder.customerName}</span>
                    <span className="text-neutral-500 block text-[10px]">{recentOrder.customerEmail}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-neutral-400 block uppercase tracking-wider">Authorized Date:</span>
                    <span className="text-neutral-800 font-medium block">{recentOrder.date}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] text-neutral-400 block uppercase tracking-wider">Secured Delivery Destination:</span>
                    <span className="text-neutral-800 font-medium leading-relaxed block">{recentOrder.customerAddress}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-neutral-400 block uppercase tracking-wider">Logistics Channel:</span>
                    <span className="text-accent-gold font-medium block">{recentOrder.deliveryMethod}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-neutral-400 block uppercase tracking-wider">Transaction Status:</span>
                    <span className="text-accent-cyan font-semibold uppercase tracking-widest block">● APPROVED_RESERVED</span>
                  </div>
                </div>

                {/* Items Summary list */}
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] text-neutral-400 block uppercase tracking-wider border-b border-neutral-200/60 pb-1">
                    ACQUIRED_ARTIFACTS:
                  </span>
                  {recentOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs">
                      <span className="text-neutral-700 font-sans tracking-wide">
                        {item.name} <span className="text-accent-gold font-bold">x{item.quantity}</span>
                      </span>
                      <span className="text-accent-cyan">{formatNaira(item.priceNaira * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing totals */}
                <div className="space-y-1.5 pt-4 border-t border-neutral-200/60 text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">SUBTOTAL RESERVES:</span>
                    <span className="text-neutral-700">{formatNaira(recentOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">DELIVERY AND LOGISTICS:</span>
                    <span className="text-neutral-700">{formatNaira(recentOrder.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">VAT (5%):</span>
                    <span className="text-neutral-700">{formatNaira(recentOrder.luxuryTax)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold pt-1 text-neutral-800 border-t border-neutral-200/60">
                    <span className="text-accent-gold uppercase font-bold">TOTAL SECURED OUTFLOW:</span>
                    <span className="text-accent-cyan text-sm">{formatNaira(recentOrder.total)}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons to close certificate */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={() => setRecentOrder(null)}
                  className="w-full py-3 bg-accent-gold text-white font-display text-[10px] tracking-widest uppercase font-semibold rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer text-center"
                >
                  DISMISS AND CONTINUE EXPERIENCE
                </button>
                <div className="flex items-center justify-center gap-1.5 text-[8px] font-mono text-neutral-400 uppercase tracking-widest">
                  <ShieldCheck size={9} />
                  Albarka Collection Institutional Trustees Certificate
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
