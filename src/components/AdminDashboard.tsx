import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  db,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  updateDoc, 
  deleteDoc,
  setDoc,
  addDoc
} from 'firebase/firestore';
import { 
  ShieldAlert, 
  Lock, 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Trash2, 
  Check, 
  X, 
  Search, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  Truck, 
  Archive, 
  ExternalLink,
  Plus,
  Edit2,
  Save,
  Layers,
  Quote
} from 'lucide-react';
import { 
  Product, 
  BusinessDivision, 
  StatItem, 
  Milestone, 
  Testimonial 
} from '../types';


interface AdminDashboardProps {
  onClose: () => void;
}

interface OrderItem {
  id: string;
  name: string;
  priceNaira: number;
  quantity: number;
  category: string;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  deliveryMethod: string;
  subtotal: number;
  deliveryFee: number;
  luxuryTax: number;
  total: number;
  date: string;
  status?: string; // 'PENDING' | 'APPROVED' | 'SHIPPED' | 'COMPLETED'
  createdAt?: any;
  items: OrderItem[];
}

interface Contact {
  id: string;
  name: string;
  email: string;
  tier: string;
  message: string;
  reviewed?: boolean;
  createdAt?: any;
}

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  // Authorization State
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState('');

  // Live Data State
  const [orders, setOrders] = useState<Order[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [divisions, setDivisions] = useState<BusinessDivision[]>([]);
  const [stats, setStats] = useState<StatItem[]>([]);
  const [timeline, setTimeline] = useState<Milestone[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & UI State
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'contacts' | 'products' | 'divisions' | 'stats' | 'timeline' | 'testimonials'>('overview');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');
  const [contactSearch, setContactSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // CRUD Editing States
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingDivision, setEditingDivision] = useState<Partial<BusinessDivision> | null>(null);
  const [editingStat, setEditingStat] = useState<Partial<StatItem> | null>(null);
  const [editingTimeline, setEditingTimeline] = useState<Partial<Milestone> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Notification Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Check passcode
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'ALBARKA_2026' || passcode.toUpperCase() === 'ALBARKA') {
      setIsAuthorized(true);
      setAuthError('');
      showToast('Sovereign Clearance Verified', 'success');
    } else {
      setAuthError('INVALID_ACCESS_CREDENTIAL');
      setTimeout(() => setAuthError(''), 3000);
    }
  };

  // Real-time listener for orders, contacts, products, divisions, stats, timeline, and testimonials
  useEffect(() => {
    if (!isAuthorized) return;

    setLoading(true);

    const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribeOrders = onSnapshot(ordersQuery, (snapshot) => {
      const ordersData: Order[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        ordersData.push({
          id: doc.id,
          ...data,
          status: data.status || 'APPROVED' // Default to approved (legacy compatibility)
        } as Order);
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error("Error loading orders:", error);
      showToast('Order stream clearance failure', 'error');
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    const contactsQuery = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    const unsubscribeContacts = onSnapshot(contactsQuery, (snapshot) => {
      const contactsData: Contact[] = [];
      snapshot.forEach((doc) => {
        contactsData.push({
          id: doc.id,
          ...doc.data()
        } as Contact);
      });
      setContacts(contactsData);
    }, (error) => {
      console.error("Error loading contacts:", error);
      showToast('Intake ledger stream failure', 'error');
      handleFirestoreError(error, OperationType.LIST, 'contacts');
    });

    const unsubscribeProducts = onSnapshot(query(collection(db, 'products')), (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(items);
    }, (error) => {
      console.error("Error loading products:", error);
    });

    const unsubscribeDivisions = onSnapshot(query(collection(db, 'divisions')), (snapshot) => {
      const items: BusinessDivision[] = [];
      snapshot.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as BusinessDivision);
      });
      setDivisions(items);
    }, (error) => {
      console.error("Error loading divisions:", error);
    });

    const unsubscribeStats = onSnapshot(query(collection(db, 'stats')), (snapshot) => {
      const items: StatItem[] = [];
      snapshot.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as StatItem);
      });
      setStats(items);
    }, (error) => {
      console.error("Error loading stats:", error);
    });

    const unsubscribeTimeline = onSnapshot(query(collection(db, 'timeline')), (snapshot) => {
      const items: Milestone[] = [];
      snapshot.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as Milestone);
      });
      items.sort((a, b) => parseInt(a.year, 10) - parseInt(b.year, 10));
      setTimeline(items);
    }, (error) => {
      console.error("Error loading timeline:", error);
    });

    const unsubscribeTestimonials = onSnapshot(query(collection(db, 'testimonials')), (snapshot) => {
      const items: Testimonial[] = [];
      snapshot.forEach(doc => {
        items.push({ id: doc.id, ...doc.data() } as Testimonial);
      });
      setTestimonials(items);
    }, (error) => {
      console.error("Error loading testimonials:", error);
    });

    return () => {
      unsubscribeOrders();
      unsubscribeContacts();
      unsubscribeProducts();
      unsubscribeDivisions();
      unsubscribeStats();
      unsubscribeTimeline();
      unsubscribeTestimonials();
    };
  }, [isAuthorized]);

  // CRUD handlers
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.priceNaira) {
      showToast('Please fill out all required fields', 'error');
      return;
    }
    try {
      const id = editingProduct.id || 'prod_' + Math.random().toString(36).substring(2, 9);
      const docRef = doc(db, 'products', id);
      const dataToSave = {
        ...editingProduct,
        id,
        priceNaira: Number(editingProduct.priceNaira),
        features: Array.isArray(editingProduct.features) 
          ? editingProduct.features 
          : String(editingProduct.features || '').split('\n').map(f => f.trim()).filter(Boolean)
      };
      await setDoc(docRef, dataToSave);
      showToast(`Product saved: ${editingProduct.name}`);
      setEditingProduct(null);
      setIsCreatingNew(false);
    } catch (error) {
      console.error("Error saving product:", error);
      showToast('Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteDoc(doc(db, 'products', productId));
      showToast('Product deleted successfully');
    } catch (error) {
      console.error("Error deleting product:", error);
      showToast('Failed to delete product', 'error');
    }
  };

  const handleSaveDivision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDivision?.id || !editingDivision?.title) {
      showToast('Please fill out all required fields', 'error');
      return;
    }
    try {
      const docRef = doc(db, 'divisions', editingDivision.id);
      const dataToSave = {
        ...editingDivision,
        features: Array.isArray(editingDivision.features) 
          ? editingDivision.features 
          : String(editingDivision.features || '').split('\n').map(f => f.trim()).filter(Boolean)
      };
      await setDoc(docRef, dataToSave);
      showToast(`Division updated: ${editingDivision.title}`);
      setEditingDivision(null);
    } catch (error) {
      console.error("Error saving division:", error);
      showToast('Failed to save division', 'error');
    }
  };

  const handleSaveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat?.label || !editingStat?.value) {
      showToast('Please fill out all required fields', 'error');
      return;
    }
    try {
      const id = editingStat.id || 'stat_' + Math.random().toString(36).substring(2, 9);
      const docRef = doc(db, 'stats', id);
      await setDoc(docRef, { ...editingStat, id });
      showToast(`Metric saved: ${editingStat.label}`);
      setEditingStat(null);
      setIsCreatingNew(false);
    } catch (error) {
      console.error("Error saving metric:", error);
      showToast('Failed to save metric', 'error');
    }
  };

  const handleDeleteStat = async (statId: string) => {
    if (!window.confirm('Are you sure you want to delete this metric?')) return;
    try {
      await deleteDoc(doc(db, 'stats', statId));
      showToast('Metric deleted successfully');
    } catch (error) {
      console.error("Error deleting metric:", error);
      showToast('Failed to delete metric', 'error');
    }
  };

  const handleSaveTimeline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTimeline?.year || !editingTimeline?.title) {
      showToast('Please fill out all required fields', 'error');
      return;
    }
    try {
      const id = editingTimeline.id || 'time_' + Math.random().toString(36).substring(2, 9);
      const docRef = doc(db, 'timeline', id);
      await setDoc(docRef, { ...editingTimeline, id });
      showToast(`Milestone saved: ${editingTimeline.year}`);
      setEditingTimeline(null);
      setIsCreatingNew(false);
    } catch (error) {
      console.error("Error saving milestone:", error);
      showToast('Failed to save milestone', 'error');
    }
  };

  const handleDeleteTimeline = async (timelineId: string) => {
    if (!window.confirm('Are you sure you want to delete this milestone?')) return;
    try {
      await deleteDoc(doc(db, 'timeline', timelineId));
      showToast('Milestone deleted successfully');
    } catch (error) {
      console.error("Error deleting milestone:", error);
      showToast('Failed to delete milestone', 'error');
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial?.author || !editingTestimonial?.quote) {
      showToast('Please fill out all required fields', 'error');
      return;
    }
    try {
      const id = editingTestimonial.id || 'test_' + Math.random().toString(36).substring(2, 9);
      const docRef = doc(db, 'testimonials', id);
      const avatarLetter = editingTestimonial.author.trim().charAt(0).toUpperCase();
      await setDoc(docRef, { ...editingTestimonial, id, avatarLetter });
      showToast(`Feedback saved for ${editingTestimonial.author}`);
      setEditingTestimonial(null);
      setIsCreatingNew(false);
    } catch (error) {
      console.error("Error saving testimonial:", error);
      showToast('Failed to save feedback', 'error');
    }
  };

  const handleDeleteTestimonial = async (testimonialId: string) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;
    try {
      await deleteDoc(doc(db, 'testimonials', testimonialId));
      showToast('Feedback deleted successfully');
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      showToast('Failed to delete feedback', 'error');
    }
  };


  // Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const orderRef = doc(db, 'orders', orderId);
      await updateDoc(orderRef, { status: newStatus });
      showToast(`Order status updated to: ${newStatus}`);
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (error) {
      console.error("Error updating order:", error);
      showToast('Failed to write update to ledger', 'error');
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  // Delete Order
  const handleDeleteOrder = async (orderId: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete order ${orderId}?`)) return;

    try {
      await deleteDoc(doc(db, 'orders', orderId));
      showToast(`Order ${orderId} purged from registry`);
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(null);
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      showToast('Purge operation aborted', 'error');
      handleFirestoreError(error, OperationType.DELETE, `orders/${orderId}`);
    }
  };

  // Toggle Contact Reviewed status
  const handleToggleContactReview = async (contactId: string, currentStatus: boolean) => {
    try {
      const contactRef = doc(db, 'contacts', contactId);
      await updateDoc(contactRef, { reviewed: !currentStatus });
      showToast(!currentStatus ? 'Memorandum marked as processed' : 'Memorandum re-opened');
    } catch (error) {
      console.error("Error updating contact:", error);
      showToast('Intake ledger state error', 'error');
      handleFirestoreError(error, OperationType.UPDATE, `contacts/${contactId}`);
    }
  };

  // Delete Contact Memorandum
  const handleDeleteContact = async (contactId: string) => {
    if (!window.confirm('Are you sure you want to delete this client memorandum?')) return;

    try {
      await deleteDoc(doc(db, 'contacts', contactId));
      showToast('Client memorandum purged');
    } catch (error) {
      console.error("Error deleting contact:", error);
      showToast('Ledger purge failure', 'error');
      handleFirestoreError(error, OperationType.DELETE, `contacts/${contactId}`);
    }
  };

  // Financial Formatting Utility
  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('NGN', '₦');
  };

  // Metrics Calculations
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const totalContacts = contacts.length;
  const unreviewedContacts = contacts.filter(c => !c.reviewed).length;

  // Filtered Orders List
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.id.toLowerCase().includes(orderSearch.toLowerCase());
    
    const matchesStatus = orderStatusFilter === 'ALL' || order.status === orderStatusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Filtered Contacts List
  const filteredContacts = contacts.filter(contact => {
    return (
      contact.name.toLowerCase().includes(contactSearch.toLowerCase()) ||
      contact.email.toLowerCase().includes(contactSearch.toLowerCase()) ||
      (contact.message && contact.message.toLowerCase().includes(contactSearch.toLowerCase())) ||
      contact.tier.toLowerCase().includes(contactSearch.toLowerCase())
    );
  });

  // Helper for generating custom charts (re-usable vectors)
  // Categories breakdown
  const categoryTotals: { [key: string]: number } = {};
  orders.forEach(order => {
    order.items?.forEach(item => {
      const cat = item.category || 'Luxury';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + (item.priceNaira * item.quantity);
    });
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-50/98 backdrop-blur-xl flex flex-col text-neutral-800 font-sans">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-sm font-mono text-xs tracking-wider uppercase flex items-center gap-2.5 shadow-xl ${
              toast.type === 'error' 
                ? 'bg-accent-amber/10 border border-accent-amber text-accent-amber' 
                : 'bg-accent-gold/10 border border-accent-gold text-accent-gold'
            }`}
          >
            {toast.type === 'error' ? <ShieldAlert size={14} /> : <ShieldCheck size={14} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {!isAuthorized ? (
        /* PASSCODE SECURITY GATEWAY */
        <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
          {/* Ambient vector glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent-gold/[0.04] blur-[100px] rounded-full pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md bg-white border border-neutral-200 p-8 rounded-sm shadow-xl text-center relative z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-800 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="w-12 h-12 bg-neutral-100 rounded-sm border border-neutral-200/60 flex items-center justify-center mx-auto mb-6 text-accent-gold">
              <Lock size={20} />
            </div>

            <span className="font-mono text-[9px] tracking-[0.4em] text-accent-gold uppercase block mb-1">
              ALBARKA_SOVEREIGN_CONSOLE
            </span>
            <h2 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 uppercase mb-2">
              Security Authorization
            </h2>
            <p className="text-xs text-neutral-500 font-light leading-relaxed mb-8 max-w-xs mx-auto">
              This terminal is bound to the Albarka private ledger core. Enter your credential key for institutional oversight.
            </p>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="relative border-b border-neutral-200 pb-1.5 text-left">
                <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase mb-1.5">
                  Secure Clearance Key
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="ENTER ACCESS KEY"
                  className="w-full bg-transparent text-sm text-neutral-800 focus:outline-none font-mono tracking-widest uppercase placeholder-neutral-300"
                  autoFocus
                />
              </div>

              {authError && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[9px] font-mono text-accent-amber tracking-wider text-left uppercase"
                >
                  // AUTH_FAILURE: {authError}
                </motion.p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-accent-gold text-white font-display text-[10px] font-semibold tracking-[0.3em] uppercase rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer mt-4"
              >
                REQUEST CLEARANCE
              </button>
            </form>

            <div className="mt-8 font-mono text-[8px] text-neutral-400 tracking-widest uppercase">
              HINT: Use <span className="text-accent-gold font-bold">ALBARKA_2026</span> to bypass authorization gate.
            </div>
          </motion.div>
        </div>
      ) : (
        /* MAIN ADMIN INTERFACE */
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Console Header */}
          <header className="sticky top-0 z-20 bg-white border-b border-neutral-200/60 py-4 px-6 md:px-12 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-1.5 rounded-sm hover:bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-neutral-900 transition-all"
                title="Return to Main Portal"
              >
                <ArrowLeft size={14} />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-syne text-sm font-bold tracking-[0.2em] text-neutral-900">
                    ALBARKA
                  </span>
                  <span className="font-mono text-[8px] px-1.5 py-0.5 bg-accent-gold/10 border border-accent-gold/30 text-accent-gold rounded-full uppercase tracking-wider font-semibold">
                    ADMIN_CONSOLE
                  </span>
                </div>
                <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase font-light">
                  SECURE LEDGER AND PRIVATE PLACEMENT AUDITING
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-sm border border-neutral-200/60 font-mono text-[10px] tracking-wider flex-wrap max-w-full">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'overview'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <LayoutDashboard size={12} />
                OVERVIEW
              </button>
              <button
                onClick={() => {
                  setActiveTab('orders');
                  setSelectedOrder(null);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 relative ${
                  activeTab === 'orders'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <ShoppingBag size={12} />
                ORDERS
                {orders.filter(o => o.status === 'PENDING' || o.status === 'APPROVED').length > 0 && (
                  <span className="absolute top-0 right-1 w-2 h-2 bg-accent-cyan rounded-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 relative ${
                  activeTab === 'contacts'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <Users size={12} />
                LEADS_INTAKE
                {unreviewedContacts > 0 && (
                  <span className="absolute top-0 right-1 w-2 h-2 bg-accent-amber rounded-full" />
                )}
              </button>
              <button
                onClick={() => {
                  setActiveTab('products');
                  setEditingProduct(null);
                  setIsCreatingNew(false);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'products'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <Archive size={12} />
                PRODUCTS
              </button>
              <button
                onClick={() => {
                  setActiveTab('divisions');
                  setEditingDivision(null);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'divisions'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <Layers size={12} />
                DIVISIONS
              </button>
              <button
                onClick={() => {
                  setActiveTab('stats');
                  setEditingStat(null);
                  setIsCreatingNew(false);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'stats'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <TrendingUp size={12} />
                METRICS
              </button>
              <button
                onClick={() => {
                  setActiveTab('timeline');
                  setEditingTimeline(null);
                  setIsCreatingNew(false);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'timeline'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <Calendar size={12} />
                TIMELINE
              </button>
              <button
                onClick={() => {
                  setActiveTab('testimonials');
                  setEditingTestimonial(null);
                  setIsCreatingNew(false);
                }}
                className={`px-3 py-1.5 rounded-sm uppercase transition-all flex items-center gap-1.5 ${
                  activeTab === 'testimonials'
                    ? 'bg-white text-accent-gold font-semibold shadow-sm border border-neutral-200/30'
                    : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60'
                }`}
              >
                <Quote size={12} />
                TESTIMONIALS
              </button>
            </div>
          </header>

          <main className="flex-1 py-8 px-6 md:px-12 max-w-7xl w-full mx-auto">
            {loading ? (
              <div className="h-96 flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-2 border-accent-gold/20 border-t-accent-gold rounded-full animate-spin mb-4" />
                <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                  DECRYPTING SECURE CHANNELS...
                </span>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    {/* METRICS ROW */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {/* Metric Card 1: Revenue */}
                      <div className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                            CUMULATIVE_OUTFLOWS
                          </span>
                          <div className="text-accent-gold p-1.5 bg-accent-gold/5 border border-accent-gold/15 rounded-sm">
                            <TrendingUp size={14} />
                          </div>
                        </div>
                        <h3 className="font-syne text-2xl font-bold tracking-tight text-neutral-900">
                          {formatNaira(totalRevenue)}
                        </h3>
                        <p className="text-[10px] text-neutral-500 font-mono mt-1 uppercase">
                          Sovereign reserves collected
                        </p>
                      </div>

                      {/* Metric Card 2: Orders */}
                      <div className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                            AUTHORIZED_ACQUISITIONS
                          </span>
                          <div className="text-accent-cyan p-1.5 bg-accent-cyan/5 border border-accent-cyan/15 rounded-sm">
                            <ShoppingBag size={14} />
                          </div>
                        </div>
                        <h3 className="font-syne text-2xl font-bold tracking-tight text-neutral-900">
                          {totalOrders}
                        </h3>
                        <p className="text-[10px] text-neutral-500 font-mono mt-1 uppercase">
                          Sovereign order counts
                        </p>
                      </div>

                      {/* Metric Card 3: Average Ticket */}
                      <div className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                            AVERAGE_placement_VALUE
                          </span>
                          <div className="text-neutral-800 p-1.5 bg-neutral-100 border border-neutral-200 rounded-sm">
                            <DollarSign size={14} />
                          </div>
                        </div>
                        <h3 className="font-syne text-2xl font-bold tracking-tight text-neutral-900">
                          {formatNaira(avgOrderValue)}
                        </h3>
                        <p className="text-[10px] text-neutral-500 font-mono mt-1 uppercase">
                          Average order ticket size
                        </p>
                      </div>

                      {/* Metric Card 4: Contact Memorandums */}
                      <div className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                            PRIVATE_placement_LEADS
                          </span>
                          <div className="text-accent-amber p-1.5 bg-accent-amber/5 border border-accent-amber/15 rounded-sm">
                            <Users size={14} />
                          </div>
                        </div>
                        <h3 className="font-syne text-2xl font-bold tracking-tight text-neutral-900 flex items-center gap-2">
                          {totalContacts}
                          {unreviewedContacts > 0 && (
                            <span className="text-[10px] font-mono tracking-normal bg-accent-amber/10 text-accent-amber px-2 py-0.5 border border-accent-amber/30 rounded-full font-semibold animate-pulse">
                              {unreviewedContacts} NEW
                            </span>
                          )}
                        </h3>
                        <p className="text-[10px] text-neutral-500 font-mono mt-1 uppercase">
                          Elite intake brief records
                        </p>
                      </div>
                    </div>

                    {/* INTERACTIVE DATA SUMMARY (BESPOKE VECTOR CHARTS) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left: Orders Value Breakdown Chart (HTML SVG) */}
                      <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase block mb-1">
                            ANALYTICS // LEDGER_VOLUME_GRAPH
                          </span>
                          <h4 className="font-syne text-md font-bold text-neutral-800 uppercase mb-6">
                            Acquisitions Velocity & Magnitude
                          </h4>
                        </div>

                        {/* Custom visual vector charts - completely compatible with React 19 / Vite */}
                        <div className="h-52 relative w-full flex items-end justify-between px-2 pt-6 border-b border-neutral-200 pb-2">
                          {/* Grid line guidelines */}
                          <div className="absolute left-0 right-0 top-[25%] border-t border-neutral-100 border-dashed" />
                          <div className="absolute left-0 right-0 top-[50%] border-t border-neutral-100 border-dashed" />
                          <div className="absolute left-0 right-0 top-[75%] border-t border-neutral-100 border-dashed" />

                          {orders.length === 0 ? (
                            <div className="absolute inset-0 flex items-center justify-center text-xs text-neutral-400 font-mono uppercase tracking-wider">
                              No transaction ledger history recorded.
                            </div>
                          ) : (
                            orders.slice(0, 10).reverse().map((order, index) => {
                              // Height proportion based on max total
                              const maxTotal = Math.max(...orders.map(o => o.total), 50000);
                              const heightPercentage = Math.min(100, Math.max(10, (order.total / maxTotal) * 100));
                              
                              return (
                                <div key={order.id} className="relative group flex-1 flex flex-col items-center mx-1">
                                  {/* Tooltip on hover */}
                                  <div className="absolute bottom-[105%] bg-neutral-900 text-white text-[9px] font-mono rounded-sm px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none whitespace-nowrap shadow-md">
                                    <span className="text-accent-gold font-bold block">{order.id}</span>
                                    {formatNaira(order.total)}
                                  </div>

                                  {/* Animated bar */}
                                  <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${heightPercentage}%` }}
                                    transition={{ delay: index * 0.05, duration: 0.8 }}
                                    className={`w-full max-w-[32px] rounded-t-sm transition-colors duration-300 relative ${
                                      order.status === 'COMPLETED' 
                                        ? 'bg-neutral-800 group-hover:bg-neutral-950' 
                                        : 'bg-accent-gold group-hover:bg-accent-gold/80'
                                    }`}
                                  >
                                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-[2px] h-[30%] bg-white/20" />
                                  </motion.div>
                                  
                                  {/* Label (Order ID short or index) */}
                                  <span className="font-mono text-[8px] text-neutral-400 mt-2 rotate-45 origin-top-left whitespace-nowrap">
                                    {order.id.slice(0, 6)}
                                  </span>
                                </div>
                              );
                            })
                          )}
                        </div>

                        <div className="flex items-center justify-between font-mono text-[8px] text-neutral-400 uppercase tracking-widest mt-12 pt-4 border-t border-neutral-100">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2 h-2 bg-accent-gold rounded-full" />
                              Active/Pending Inflow
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="w-2 h-2 bg-neutral-800 rounded-full" />
                              Purged or Cleared
                            </span>
                          </div>
                          <span>X-AXIS: REGISTRY ORDER SEQUENCE</span>
                        </div>
                      </div>

                      {/* Right: Portfolio Division Allocations breakdown */}
                      <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase block mb-1">
                            LOGISTICS // ACQUISITION_CATEGORIES
                          </span>
                          <h4 className="font-syne text-md font-bold text-neutral-800 uppercase mb-4">
                            Sovereign Item Allocations
                          </h4>
                        </div>

                        {/* List of categories with custom beautiful indicators */}
                        <div className="space-y-4 py-2">
                          {Object.keys(categoryTotals).length === 0 ? (
                            <div className="h-40 flex items-center justify-center text-xs text-neutral-400 font-mono uppercase">
                              No artifacts classified.
                            </div>
                          ) : (
                            Object.entries(categoryTotals).map(([category, value]) => {
                              const sharePercentage = totalRevenue > 0 ? (value / totalRevenue) * 100 : 0;
                              
                              return (
                                <div key={category} className="space-y-1">
                                  <div className="flex justify-between items-end text-xs">
                                    <span className="font-mono text-[10px] text-neutral-700 uppercase tracking-wide">
                                      {category}
                                    </span>
                                    <span className="font-mono text-[10px] text-neutral-800 font-semibold">
                                      {formatNaira(value)} ({sharePercentage.toFixed(1)}%)
                                    </span>
                                  </div>
                                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${sharePercentage}%` }}
                                      transition={{ duration: 0.8 }}
                                      className="h-full bg-accent-gold"
                                    />
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        <div className="font-mono text-[8px] text-neutral-400 uppercase tracking-widest border-t border-neutral-100 pt-3 mt-4 text-center">
                          DYNAMIC DISTRIBUTION IN REAL-TIME
                        </div>
                      </div>
                    </div>

                    {/* RECENT RECORDS QUICK PANEL */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Recent Orders Ledger Summary */}
                      <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-syne text-sm font-bold text-neutral-800 uppercase tracking-wide">
                            Recent Placed Orders Ledger
                          </h4>
                          <button 
                            onClick={() => setActiveTab('orders')}
                            className="font-mono text-[9px] tracking-widest text-accent-gold hover:text-neutral-900 transition-colors uppercase cursor-pointer"
                          >
                            Full Registry // View
                          </button>
                        </div>

                        <div className="divide-y divide-neutral-100 font-mono text-[11px]">
                          {orders.length === 0 ? (
                            <p className="py-8 text-neutral-400 text-center">No orders registered yet.</p>
                          ) : (
                            orders.slice(0, 4).map((order) => (
                              <div key={order.id} className="py-3.5 flex justify-between items-center hover:bg-neutral-50/50 transition-colors px-1">
                                <div>
                                  <span className="text-neutral-800 font-bold block">{order.id}</span>
                                  <span className="text-neutral-500 text-[10px] block font-light">{order.customerName}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-accent-cyan font-bold block">{formatNaira(order.total)}</span>
                                  <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded-full border tracking-wide inline-block ${
                                    order.status === 'COMPLETED' 
                                      ? 'bg-neutral-100 border-neutral-300 text-neutral-600'
                                      : order.status === 'SHIPPED'
                                      ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan'
                                      : 'bg-accent-gold/10 border-accent-gold/30 text-accent-gold'
                                  }`}>
                                    {order.status || 'APPROVED'}
                                  </span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* Recent Contacts Memorandums */}
                      <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-syne text-sm font-bold text-neutral-800 uppercase tracking-wide">
                            Elite Intake Briefs
                          </h4>
                          <button 
                            onClick={() => setActiveTab('contacts')}
                            className="font-mono text-[9px] tracking-widest text-accent-gold hover:text-neutral-900 transition-colors uppercase cursor-pointer"
                          >
                            Intake Pool // View
                          </button>
                        </div>

                        <div className="divide-y divide-neutral-100 font-mono text-[11px]">
                          {contacts.length === 0 ? (
                            <p className="py-8 text-neutral-400 text-center">No memorandum recorded yet.</p>
                          ) : (
                            contacts.slice(0, 4).map((contact) => (
                              <div key={contact.id} className="py-3 flex justify-between items-center hover:bg-neutral-50/50 transition-colors px-1">
                                <div className="min-w-0 pr-4">
                                  <span className="text-neutral-800 font-semibold block truncate">{contact.name}</span>
                                  <span className="text-accent-gold text-[9px] block uppercase tracking-wider">{contact.tier}</span>
                                </div>
                                <div>
                                  <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded-full border tracking-wide inline-block ${
                                    contact.reviewed 
                                      ? 'bg-neutral-100 border-neutral-300 text-neutral-500' 
                                      : 'bg-accent-amber/10 border-accent-amber/30 text-accent-amber animate-pulse'
                                  }`}>
                                    {contact.reviewed ? 'PROCESSED' : 'ACTIVE'}
                                  </span>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ORDERS LEDGER TAB */}
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                  >
                    {/* Orders List Panel */}
                    <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col h-[650px] overflow-hidden">
                      {/* Search & Filter Header */}
                      <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-3 bg-neutral-100 px-3.5 py-2.5 rounded-sm border border-neutral-200">
                          <Search size={14} className="text-neutral-400" />
                          <input
                            type="text"
                            placeholder="SEARCH BY ORDER_ID, NAME, OR EMAIL..."
                            value={orderSearch}
                            onChange={(e) => setOrderSearch(e.target.value)}
                            className="w-full bg-transparent text-xs font-mono tracking-widest uppercase focus:outline-none placeholder-neutral-400"
                          />
                          {orderSearch && (
                            <button onClick={() => setOrderSearch('')}>
                              <X size={12} className="text-neutral-400 hover:text-neutral-800" />
                            </button>
                          )}
                        </div>

                        {/* Status Filter Tab Buttons */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 font-mono text-[9px] tracking-wider border-b border-neutral-100">
                          {['ALL', 'APPROVED', 'SHIPPED', 'COMPLETED'].map((status) => (
                            <button
                              key={status}
                              onClick={() => setOrderStatusFilter(status)}
                              className={`px-3 py-1.5 rounded-sm border transition-all uppercase whitespace-nowrap cursor-pointer ${
                                orderStatusFilter === status
                                  ? 'bg-accent-gold/10 border-accent-gold text-accent-gold font-bold'
                                  : 'border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50'
                              }`}
                            >
                              {status === 'ALL' ? 'ALL_ORDERS' : status}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Orders Scroll Container */}
                      <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 divide-y divide-neutral-100">
                        {filteredOrders.length === 0 ? (
                          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-neutral-400 font-mono text-xs">
                            <Archive size={32} className="mb-3 text-neutral-300" />
                            NO SECURE TRANSACTIONS MATCH CRITERIA.
                          </div>
                        ) : (
                          filteredOrders.map((order) => {
                            const isSelected = selectedOrder?.id === order.id;
                            
                            return (
                              <div
                                key={order.id}
                                onClick={() => setSelectedOrder(order)}
                                className={`pt-3.5 pb-2.5 px-3 rounded-sm flex items-center justify-between cursor-pointer transition-all ${
                                  isSelected 
                                    ? 'bg-accent-gold/[0.03] border-l-2 border-accent-gold shadow-sm' 
                                    : 'hover:bg-neutral-50'
                                }`}
                              >
                                <div className="space-y-1 min-w-0 pr-4">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-neutral-900 tracking-wide">
                                      {order.id}
                                    </span>
                                    <span className="font-mono text-[8px] text-neutral-400">
                                      {order.date}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-neutral-600 font-mono truncate">
                                    {order.customerName} // <span className="text-[10px] text-neutral-400">{order.customerEmail}</span>
                                  </div>
                                  <div className="text-[9px] font-mono text-neutral-400 uppercase">
                                    {order.items?.length || 0} items // Dispatch: {order.deliveryMethod.split(' ')[0]}
                                  </div>
                                </div>

                                <div className="text-right space-y-1 shrink-0">
                                  <span className="font-mono text-xs font-bold text-accent-cyan block">
                                    {formatNaira(order.total)}
                                  </span>
                                  <span className={`text-[8px] font-mono uppercase px-2 py-0.5 rounded-full border tracking-wide inline-block ${
                                    order.status === 'COMPLETED' 
                                      ? 'bg-neutral-100 border-neutral-300 text-neutral-600'
                                      : order.status === 'SHIPPED'
                                      ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan'
                                      : 'bg-accent-gold/10 border-accent-gold/30 text-accent-gold'
                                  }`}>
                                    {order.status || 'APPROVED'}
                                  </span>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Order Details Panel */}
                    <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 rounded-sm shadow-sm flex flex-col h-[650px] overflow-hidden justify-between">
                      {selectedOrder ? (
                        <>
                          <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                            {/* Heading */}
                            <div className="border-b border-neutral-200 pb-4">
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-mono text-[9px] tracking-widest text-accent-gold uppercase font-bold">
                                  ACQUISITION_VERIFICATION
                                </span>
                                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border tracking-wider font-semibold ${
                                  selectedOrder.status === 'COMPLETED' 
                                    ? 'bg-neutral-100 border-neutral-300 text-neutral-600'
                                    : selectedOrder.status === 'SHIPPED'
                                    ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan'
                                    : 'bg-accent-gold/10 border-accent-gold/30 text-accent-gold'
                                }`}>
                                  {selectedOrder.status || 'APPROVED'}
                                </span>
                              </div>
                              <h3 className="font-syne text-xl font-bold tracking-tight text-neutral-900 uppercase">
                                {selectedOrder.id}
                              </h3>
                              <span className="font-mono text-[9px] text-neutral-400 block mt-1 uppercase">
                                Registered Ledger Date: {selectedOrder.date}
                              </span>
                            </div>

                            {/* Acquirer Credentials */}
                            <div className="space-y-3 font-mono text-[11px] bg-neutral-50 p-4 rounded-sm border border-neutral-200/60">
                              <span className="text-[9px] text-neutral-400 block uppercase tracking-wider font-bold">
                                // Acquirer Credentials
                              </span>
                              
                              <div className="flex gap-2 items-center">
                                <Users size={12} className="text-neutral-400" />
                                <span className="text-neutral-800 font-semibold">{selectedOrder.customerName}</span>
                              </div>
                              <div className="flex gap-2 items-center">
                                <Mail size={12} className="text-neutral-400" />
                                <a href={`mailto:${selectedOrder.customerEmail}`} className="text-neutral-600 hover:text-accent-gold transition-colors break-all">
                                  {selectedOrder.customerEmail}
                                </a>
                              </div>
                              <div className="flex gap-2 items-center">
                                <Phone size={12} className="text-neutral-400" />
                                <span className="text-neutral-600">{selectedOrder.customerPhone}</span>
                              </div>
                              <div className="flex gap-2 items-start pt-1.5 border-t border-neutral-200/50">
                                <MapPin size={12} className="text-neutral-400 shrink-0 mt-0.5" />
                                <span className="text-neutral-600 leading-relaxed break-words">{selectedOrder.customerAddress}</span>
                              </div>
                            </div>

                            {/* Artifact Items Purchased */}
                            <div className="space-y-3">
                              <span className="font-mono text-[9px] text-neutral-400 block uppercase tracking-wider font-bold">
                                // Acquired Items
                              </span>
                              
                              <div className="space-y-3">
                                {selectedOrder.items?.map((item, idx) => (
                                  <div key={idx} className="flex justify-between items-center border-b border-neutral-100 pb-2 text-xs">
                                    <div>
                                      <span className="font-syne text-xs font-bold text-neutral-800 block uppercase">
                                        {item.name}
                                      </span>
                                      <span className="font-mono text-[9px] text-neutral-400 uppercase">
                                        Category: {item.category} // Qty: <span className="text-accent-gold font-bold">{item.quantity}</span>
                                      </span>
                                    </div>
                                    <span className="font-mono text-xs font-semibold text-neutral-800">
                                      {formatNaira(item.priceNaira * item.quantity)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Logistics details */}
                            <div className="space-y-2.5 font-mono text-[11px] border-t border-neutral-100 pt-4">
                              <div className="flex justify-between">
                                <span className="text-neutral-400">LOGISTICS_CHANNEL:</span>
                                <span className="text-neutral-700 font-medium">{selectedOrder.deliveryMethod}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-neutral-400">SUBTOTAL_RESERVES:</span>
                                <span className="text-neutral-700">{formatNaira(selectedOrder.subtotal)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-neutral-400">DELIVERY_HANDLING:</span>
                                <span className="text-neutral-700">{formatNaira(selectedOrder.deliveryFee || 0)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-neutral-400">VAT (5%):</span>
                                <span className="text-neutral-700">{formatNaira(selectedOrder.luxuryTax || 0)}</span>
                              </div>
                              <div className="flex justify-between items-end text-sm font-bold border-t border-neutral-100 pt-2 text-neutral-800">
                                <span className="text-accent-gold uppercase tracking-wider">TOTAL SECURED OUTFLOW:</span>
                                <span className="text-accent-cyan font-bold">{formatNaira(selectedOrder.total)}</span>
                              </div>
                            </div>
                          </div>

                          {/* Order Actions Block */}
                          <div className="border-t border-neutral-200 pt-4 mt-4 space-y-3 shrink-0">
                            <span className="font-mono text-[9px] text-neutral-400 block uppercase tracking-widest mb-1 font-bold">
                              // SECURE_LEDGER_ACTIONS
                            </span>
                            
                            <div className="grid grid-cols-3 gap-2">
                              {/* Approve action */}
                              <button
                                onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'APPROVED')}
                                disabled={selectedOrder.status === 'APPROVED'}
                                className={`py-2 px-1.5 rounded-sm font-mono text-[9px] tracking-wider uppercase text-center transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                                  selectedOrder.status === 'APPROVED'
                                    ? 'bg-accent-gold/5 border-accent-gold text-accent-gold font-bold pointer-events-none'
                                    : 'border-neutral-200 hover:border-accent-gold hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900'
                                }`}
                              >
                                <Check size={10} />
                                APPROVED
                              </button>

                              {/* Ship action */}
                              <button
                                onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'SHIPPED')}
                                disabled={selectedOrder.status === 'SHIPPED'}
                                className={`py-2 px-1.5 rounded-sm font-mono text-[9px] tracking-wider uppercase text-center transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                                  selectedOrder.status === 'SHIPPED'
                                    ? 'bg-accent-cyan/10 border-accent-cyan text-accent-cyan font-bold pointer-events-none'
                                    : 'border-neutral-200 hover:border-accent-cyan hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900'
                                }`}
                              >
                                <Truck size={10} />
                                SHIPPED
                              </button>

                              {/* Complete action */}
                              <button
                                onClick={() => handleUpdateOrderStatus(selectedOrder.id, 'COMPLETED')}
                                disabled={selectedOrder.status === 'COMPLETED'}
                                className={`py-2 px-1.5 rounded-sm font-mono text-[9px] tracking-wider uppercase text-center transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                                  selectedOrder.status === 'COMPLETED'
                                    ? 'bg-neutral-800 border-neutral-900 text-white font-bold pointer-events-none'
                                    : 'border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 text-neutral-600 hover:text-neutral-900'
                                }`}
                              >
                                <ShieldCheck size={10} />
                                COMPLETED
                              </button>
                            </div>

                            {/* Purge registry */}
                            <button
                              onClick={() => handleDeleteOrder(selectedOrder.id)}
                              className="w-full py-2 bg-neutral-100 hover:bg-accent-amber/10 border border-neutral-200 hover:border-accent-amber text-neutral-500 hover:text-accent-amber font-mono text-[9px] tracking-widest uppercase rounded-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 size={11} />
                              PURGE TRANSACT_ID FROM REGISTRY
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 font-mono text-xs">
                          <Lock size={32} className="mb-3 text-neutral-300 animate-pulse" />
                          SELECT_ACQUISITION_ID_TO_AUDIT
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* 3. CONTACTS INTAKE TAB */}
                {activeTab === 'contacts' && (
                  <motion.div
                    key="contacts"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    {/* Search Panel Header */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <div className="flex items-center gap-3 bg-white px-3.5 py-2 rounded-sm border border-neutral-200 w-full sm:max-w-md">
                        <Search size={14} className="text-neutral-400" />
                        <input
                          type="text"
                          placeholder="SEARCH MEMORANDUM REGISTRY..."
                          value={contactSearch}
                          onChange={(e) => setContactSearch(e.target.value)}
                          className="w-full bg-transparent text-xs font-mono tracking-widest uppercase focus:outline-none placeholder-neutral-400"
                        />
                        {contactSearch && (
                          <button onClick={() => setContactSearch('')}>
                            <X size={12} className="text-neutral-400 hover:text-neutral-800" />
                          </button>
                        )}
                      </div>

                      <div className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
                        Total leads tracked: <span className="text-neutral-800 font-bold">{filteredContacts.length}</span>
                      </div>
                    </div>

                    {/* Contacts Ledger List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredContacts.length === 0 ? (
                        <div className="col-span-full py-16 bg-white border border-neutral-200 rounded-sm text-center text-neutral-400 font-mono text-xs">
                          <Archive size={32} className="mx-auto mb-3 text-neutral-300" />
                          NO CLIENT INTAKE BRIEFINGS IN REGISTRY.
                        </div>
                      ) : (
                        filteredContacts.map((contact) => (
                          <div
                            key={contact.id}
                            className={`bg-white border p-6 rounded-sm shadow-sm flex flex-col justify-between transition-all ${
                              contact.reviewed 
                                ? 'border-neutral-200 hover:border-neutral-300 opacity-80' 
                                : 'border-accent-gold shadow-md shadow-accent-gold/5'
                            }`}
                          >
                            <div className="space-y-4">
                              {/* Metadata status bar */}
                              <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                                <span className="font-mono text-[8px] text-neutral-400 tracking-wider">
                                  ID: {contact.id.slice(0, 10).toUpperCase()}
                                </span>
                                <span className={`text-[8px] font-mono uppercase px-2 py-0.5 rounded-full border tracking-wide inline-block ${
                                  contact.reviewed 
                                    ? 'bg-neutral-100 border-neutral-300 text-neutral-500' 
                                    : 'bg-accent-amber/10 border-accent-amber/30 text-accent-amber'
                                }`}>
                                  {contact.reviewed ? 'PROCESSED' : 'ACTIVE_LEAD'}
                                </span>
                              </div>

                              {/* Details */}
                              <div>
                                <h4 className="font-syne text-md font-bold text-neutral-800 uppercase tracking-wide">
                                  {contact.name}
                                </h4>
                                <a 
                                  href={`mailto:${contact.email}`} 
                                  className="font-mono text-[10px] text-accent-gold hover:text-neutral-900 transition-all block mt-0.5 tracking-wider break-all"
                                >
                                  {contact.email}
                                </a>
                                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block mt-2">
                                  TIER: <span className="text-neutral-800 font-semibold">{contact.tier}</span>
                                </span>
                              </div>

                              {/* Message Memorandum */}
                              <div className="bg-neutral-50 p-4 rounded-sm border border-neutral-200/50 min-h-[90px]">
                                <span className="block font-mono text-[8px] text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                                  // Client Briefing Memorandum
                                </span>
                                <p className="text-xs text-neutral-600 font-light italic leading-relaxed break-words">
                                  {contact.message ? `"${contact.message}"` : 'No written memorandum submitted.'}
                                </p>
                              </div>
                            </div>

                            {/* Actions bar */}
                            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between gap-4">
                              <button
                                onClick={() => handleToggleContactReview(contact.id, !!contact.reviewed)}
                                className={`flex-1 py-2 font-mono text-[9px] tracking-wider uppercase border rounded-sm flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                                  contact.reviewed
                                    ? 'border-neutral-200 hover:border-neutral-400 text-neutral-500 hover:text-neutral-800'
                                    : 'border-accent-gold/40 bg-accent-gold/[0.02] hover:bg-accent-gold/10 text-accent-gold font-bold'
                                }`}
                              >
                                {contact.reviewed ? (
                                  <>
                                    <X size={10} />
                                    RE-OPEN_LEAD
                                  </>
                                ) : (
                                  <>
                                    <Check size={10} />
                                    MARK_PROCESSED
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => handleDeleteContact(contact.id)}
                                className="p-2 border border-neutral-200 hover:border-accent-amber text-neutral-400 hover:text-accent-amber hover:bg-neutral-50 rounded-sm transition-colors cursor-pointer"
                                title="Delete Memorandum"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}

                {/* PRODUCTS TAB */}
                {activeTab === 'products' && (
                  <motion.div
                    key="products"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        Manage Premium Artifact Collection ({products.length})
                      </span>
                      <button
                        onClick={() => {
                          setEditingProduct({
                            name: '',
                            priceNaira: 0,
                            category: 'textiles',
                            description: '',
                            features: [],
                            imageUrl: 'https://images.unsplash.com/photo-1584290862277-4ee340d4a2be?auto=format&fit=crop&w=600&q=80',
                            highlight: ''
                          });
                          setIsCreatingNew(true);
                        }}
                        className="px-4 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                      >
                        <Plus size={14} />
                        REGISTER NEW PRODUCT
                      </button>
                    </div>

                    {editingProduct ? (
                      /* PRODUCT CREATE/EDIT FORM */
                      <form onSubmit={handleSaveProduct} className="bg-white border border-neutral-200 p-8 rounded-sm shadow-lg max-w-2xl mx-auto space-y-6">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                          <h3 className="font-syne text-lg font-bold text-neutral-800 uppercase tracking-wide">
                            {isCreatingNew ? '// REGISTER NEW PORTFOLIO ARTIFACT' : '// EDIT PORTFOLIO ARTIFACT'}
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(null);
                              setIsCreatingNew(false);
                            }}
                            className="p-1 text-neutral-400 hover:text-neutral-800"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Artifact Name *</label>
                            <input
                              type="text"
                              value={editingProduct.name || ''}
                              onChange={e => setEditingProduct(prev => ({ ...prev, name: e.target.value }))}
                              required
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Category *</label>
                            <select
                              value={editingProduct.category || 'textiles'}
                              onChange={e => setEditingProduct(prev => ({ ...prev, category: e.target.value as any }))}
                              required
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            >
                              <option value="textiles">Premium Textiles</option>
                              <option value="apparel">Cold-Weather Wear</option>
                              <option value="home">Warm Bedding</option>
                              <option value="luggage">Artisan Bags</option>
                              <option value="rugs">Heritage Rugs</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Price (₦ Naira) *</label>
                            <input
                              type="number"
                              value={editingProduct.priceNaira || 0}
                              onChange={e => setEditingProduct(prev => ({ ...prev, priceNaira: Number(e.target.value) }))}
                              required
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs font-mono focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Product Highlight / Badge</label>
                            <input
                              type="text"
                              value={editingProduct.highlight || ''}
                              onChange={e => setEditingProduct(prev => ({ ...prev, highlight: e.target.value }))}
                              placeholder="e.g. Jos Handcrafted Leather"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Image URL *</label>
                          <input
                            type="text"
                            value={editingProduct.imageUrl || ''}
                            onChange={e => setEditingProduct(prev => ({ ...prev, imageUrl: e.target.value }))}
                            required
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Description *</label>
                          <textarea
                            value={editingProduct.description || ''}
                            onChange={e => setEditingProduct(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={3}
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Key Features (One per line) *</label>
                          <textarea
                            value={Array.isArray(editingProduct.features) ? editingProduct.features.join('\n') : editingProduct.features || ''}
                            onChange={e => setEditingProduct(prev => ({ ...prev, features: e.target.value }))}
                            placeholder="locally-sourced materials&#10;reinforced hand-stitching"
                            rows={3}
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(null);
                              setIsCreatingNew(false);
                            }}
                            className="px-4 py-2 border border-neutral-200 text-neutral-500 font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-100"
                          >
                            CANCEL
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all flex items-center gap-1.5"
                          >
                            <Save size={12} />
                            SAVE_ARTIFACT
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* PRODUCT LISTING */
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                          <div key={product.id} className="bg-white border border-neutral-200 p-5 rounded-sm shadow-sm hover:border-neutral-300 hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="space-y-4">
                              <div className="aspect-video w-full rounded-sm overflow-hidden bg-neutral-100 border border-neutral-200">
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>

                              <div>
                                <div className="flex justify-between items-start">
                                  <span className="font-mono text-[8px] bg-accent-gold/10 text-accent-gold border border-accent-gold/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                    {product.category}
                                  </span>
                                  <span className="font-mono text-xs font-bold text-neutral-800">
                                    {formatNaira(product.priceNaira)}
                                  </span>
                                </div>
                                <h4 className="font-syne text-sm font-bold text-neutral-800 uppercase tracking-wide mt-2 line-clamp-1">
                                  {product.name}
                                </h4>
                                <p className="text-[11px] text-neutral-500 font-light mt-1.5 line-clamp-2 leading-relaxed">
                                  {product.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2 border-t border-neutral-100 pt-3 mt-4">
                              <button
                                onClick={() => {
                                  setEditingProduct({ ...product });
                                  setIsCreatingNew(false);
                                }}
                                className="flex-1 py-1.5 border border-neutral-200 hover:border-accent-gold hover:bg-accent-gold/[0.02] text-neutral-600 hover:text-accent-gold font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1"
                              >
                                <Edit2 size={10} />
                                EDIT
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="p-1.5 border border-neutral-200 hover:border-accent-amber text-neutral-400 hover:text-accent-amber hover:bg-neutral-50 rounded-sm transition-colors"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* DIVISIONS TAB */}
                {activeTab === 'divisions' && (
                  <motion.div
                    key="divisions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-neutral-200/60 pb-4">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        Audit Institutional Foundations (Static Core Pillars)
                      </span>
                    </div>

                    {editingDivision ? (
                      /* DIVISION EDIT FORM */
                      <form onSubmit={handleSaveDivision} className="bg-white border border-neutral-200 p-8 rounded-sm shadow-lg max-w-2xl mx-auto space-y-6">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                          <h3 className="font-syne text-lg font-bold text-neutral-800 uppercase tracking-wide">
                            // RECONFIGURE COHERENT DIVISIONS (PILLARS)
                          </h3>
                          <button
                            type="button"
                            onClick={() => setEditingDivision(null)}
                            className="p-1 text-neutral-400 hover:text-neutral-800"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Division Title *</label>
                          <input
                            type="text"
                            value={editingDivision.title || ''}
                            onChange={e => setEditingDivision(prev => ({ ...prev, title: e.target.value }))}
                            required
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Subheading *</label>
                          <input
                            type="text"
                            value={editingDivision.subheading || ''}
                            onChange={e => setEditingDivision(prev => ({ ...prev, subheading: e.target.value }))}
                            required
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Core Description *</label>
                          <textarea
                            value={editingDivision.description || ''}
                            onChange={e => setEditingDivision(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={4}
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Operational Attributes (One per line) *</label>
                          <textarea
                            value={Array.isArray(editingDivision.features) ? editingDivision.features.join('\n') : editingDivision.features || ''}
                            onChange={e => setEditingDivision(prev => ({ ...prev, features: e.target.value }))}
                            placeholder="Asset Management&#10;Supply Logistics"
                            rows={4}
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => setEditingDivision(null)}
                            className="px-4 py-2 border border-neutral-200 text-neutral-500 font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-100"
                          >
                            CANCEL
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all flex items-center gap-1.5"
                          >
                            <Save size={12} />
                            COMMIT_PILLAR_STATE
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* DIVISION LISTING */
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {divisions.map(div => (
                          <div key={div.id} className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all flex flex-col justify-between">
                            <div className="space-y-4">
                              <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
                                  ID: {div.id.toUpperCase()}
                                </span>
                                <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-sm border tracking-wider font-semibold bg-accent-${div.accent}/10 border-accent-${div.accent}/30 text-accent-${div.accent}`}>
                                  {div.accent}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-syne text-md font-bold text-neutral-800 uppercase tracking-wide">
                                  {div.title}
                                </h4>
                                <p className="font-mono text-[9px] text-accent-gold uppercase mt-1 tracking-wider">
                                  {div.subheading}
                                </p>
                                <p className="text-[11px] text-neutral-500 font-light leading-relaxed mt-3">
                                  {div.description}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => setEditingDivision({ ...div })}
                              className="w-full mt-6 py-2 border border-neutral-200 hover:border-accent-gold hover:bg-accent-gold/[0.02] text-neutral-600 hover:text-accent-gold font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1"
                            >
                              <Edit2 size={10} />
                              RECONFIGURE PILLAR
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* METRICS TAB */}
                {activeTab === 'stats' && (
                  <motion.div
                    key="stats"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        Sovereign Registry Financial Metrics ({stats.length})
                      </span>
                      <button
                        onClick={() => {
                          setEditingStat({
                            label: '',
                            value: '',
                            description: ''
                          });
                          setIsCreatingNew(true);
                        }}
                        className="px-4 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                      >
                        <Plus size={14} />
                        CREATE METRIC RECORD
                      </button>
                    </div>

                    {editingStat ? (
                      /* METRIC FORM */
                      <form onSubmit={handleSaveStat} className="bg-white border border-neutral-200 p-8 rounded-sm shadow-lg max-w-2xl mx-auto space-y-6">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                          <h3 className="font-syne text-lg font-bold text-neutral-800 uppercase tracking-wide">
                            {isCreatingNew ? '// REGISTER STATISTICAL METRIC' : '// EDIT STATISTICAL METRIC'}
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingStat(null);
                              setIsCreatingNew(false);
                            }}
                            className="p-1 text-neutral-400 hover:text-neutral-800"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Metric Label / Title *</label>
                            <input
                              type="text"
                              value={editingStat.label || ''}
                              onChange={e => setEditingStat(prev => ({ ...prev, label: e.target.value }))}
                              required
                              placeholder="e.g. Traditional Weaving Partners"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Metric Value *</label>
                            <input
                              type="text"
                              value={editingStat.value || ''}
                              onChange={e => setEditingStat(prev => ({ ...prev, value: e.target.value }))}
                              required
                              placeholder="e.g. ₦1.2B+ or 100%"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs font-mono focus:outline-none focus:border-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Description *</label>
                          <textarea
                            value={editingStat.description || ''}
                            onChange={e => setEditingStat(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={3}
                            placeholder="Subtle context describing the achievement"
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingStat(null);
                              setIsCreatingNew(false);
                            }}
                            className="px-4 py-2 border border-neutral-200 text-neutral-500 font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-100"
                          >
                            CANCEL
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all flex items-center gap-1.5"
                          >
                            <Save size={12} />
                            SAVE_METRIC
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* METRIC LISTING */
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map(stat => (
                          <div key={stat.id} className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all flex flex-col justify-between">
                            <div>
                              <span className="block font-mono text-[8px] text-neutral-400 uppercase tracking-wider mb-2">
                                ID: {stat.id.toUpperCase()}
                              </span>
                              <h3 className="font-syne text-3xl font-extrabold text-neutral-900 uppercase">
                                {stat.value}
                              </h3>
                              <h4 className="font-display text-xs tracking-wider text-neutral-800 uppercase font-semibold mt-1">
                                {stat.label}
                              </h4>
                              <p className="text-[11px] text-neutral-500 leading-relaxed font-light mt-3">
                                {stat.description}
                              </p>
                            </div>

                            <div className="flex gap-2 border-t border-neutral-100 pt-3 mt-5">
                              <button
                                onClick={() => {
                                  setEditingStat({ ...stat });
                                  setIsCreatingNew(false);
                                }}
                                className="flex-1 py-1.5 border border-neutral-200 hover:border-accent-gold hover:bg-accent-gold/[0.02] text-neutral-600 hover:text-accent-gold font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1"
                              >
                                <Edit2 size={10} />
                                EDIT
                              </button>
                              <button
                                onClick={() => handleDeleteStat(stat.id)}
                                className="p-1.5 border border-neutral-200 hover:border-accent-amber text-neutral-400 hover:text-accent-amber hover:bg-neutral-50 rounded-sm transition-colors"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TIMELINE TAB */}
                {activeTab === 'timeline' && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        Audit Institutional Historic Milestones ({timeline.length})
                      </span>
                      <button
                        onClick={() => {
                          setEditingTimeline({
                            year: '',
                            title: '',
                            description: '',
                            details: ''
                          });
                          setIsCreatingNew(true);
                        }}
                        className="px-4 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                      >
                        <Plus size={14} />
                        CREATE MILESTONE
                      </button>
                    </div>

                    {editingTimeline ? (
                      /* TIMELINE FORM */
                      <form onSubmit={handleSaveTimeline} className="bg-white border border-neutral-200 p-8 rounded-sm shadow-lg max-w-2xl mx-auto space-y-6">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                          <h3 className="font-syne text-lg font-bold text-neutral-800 uppercase tracking-wide">
                            {isCreatingNew ? '// REGISTER CHRONOLOGICAL MILESTONE' : '// EDIT CHRONOLOGICAL MILESTONE'}
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTimeline(null);
                              setIsCreatingNew(false);
                            }}
                            className="p-1 text-neutral-400 hover:text-neutral-800"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Chronicle Year *</label>
                            <input
                              type="text"
                              value={editingTimeline.year || ''}
                              onChange={e => setEditingTimeline(prev => ({ ...prev, year: e.target.value }))}
                              required
                              placeholder="e.g. 2026"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs font-mono focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Milestone Title *</label>
                            <input
                              type="text"
                              value={editingTimeline.title || ''}
                              onChange={e => setEditingTimeline(prev => ({ ...prev, title: e.target.value }))}
                              required
                              placeholder="e.g. Institutional Launch"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Short Description *</label>
                          <textarea
                            value={editingTimeline.description || ''}
                            onChange={e => setEditingTimeline(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={3}
                            placeholder="Core operational milestone highlight"
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Technical Detail Breakdown *</label>
                          <textarea
                            value={editingTimeline.details || ''}
                            onChange={e => setEditingTimeline(prev => ({ ...prev, details: e.target.value }))}
                            required
                            rows={3}
                            placeholder="Systematic details in small print font"
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTimeline(null);
                              setIsCreatingNew(false);
                            }}
                            className="px-4 py-2 border border-neutral-200 text-neutral-500 font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-100"
                          >
                            CANCEL
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all flex items-center gap-1.5"
                          >
                            <Save size={12} />
                            SAVE_MILESTONE
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* TIMELINE LISTING */
                      <div className="space-y-4">
                        {timeline.map(milestone => (
                          <div key={milestone.id} className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex items-start gap-4">
                              <span className="font-mono text-xs font-bold tracking-wider text-accent-gold bg-accent-gold/5 border border-accent-gold/20 px-3 py-1 rounded-sm shrink-0">
                                {milestone.year}
                              </span>
                              <div>
                                <h4 className="font-syne text-sm font-bold text-neutral-800 uppercase tracking-wide">
                                  {milestone.title}
                                </h4>
                                <p className="text-[11px] text-neutral-500 mt-1">
                                  {milestone.description}
                                </p>
                                <p className="text-[10px] text-neutral-400 font-light mt-1.5 border-t border-neutral-100 pt-1.5 max-w-2xl">
                                  {milestone.details}
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2 w-full md:w-auto self-stretch md:self-auto border-t md:border-t-0 border-neutral-100 pt-3 md:pt-0 shrink-0">
                              <button
                                onClick={() => {
                                  setEditingTimeline({ ...milestone });
                                  setIsCreatingNew(false);
                                }}
                                className="flex-1 md:flex-none px-4 py-1.5 border border-neutral-200 hover:border-accent-gold hover:bg-accent-gold/[0.02] text-neutral-600 hover:text-accent-gold font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1"
                              >
                                <Edit2 size={10} />
                                EDIT
                              </button>
                              <button
                                onClick={() => handleDeleteTimeline(milestone.id)}
                                className="p-1.5 border border-neutral-200 hover:border-accent-amber text-neutral-400 hover:text-accent-amber hover:bg-neutral-50 rounded-sm transition-colors"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TESTIMONIALS TAB */}
                {activeTab === 'testimonials' && (
                  <motion.div
                    key="testimonials"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                        Sovereign Endorsement Ledger ({testimonials.length})
                      </span>
                      <button
                        onClick={() => {
                          setEditingTestimonial({
                            author: '',
                            role: '',
                            company: '',
                            quote: ''
                          });
                          setIsCreatingNew(true);
                        }}
                        className="px-4 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                      >
                        <Plus size={14} />
                        CREATE ENDORSEMENT
                      </button>
                    </div>

                    {editingTestimonial ? (
                      /* TESTIMONIAL FORM */
                      <form onSubmit={handleSaveTestimonial} className="bg-white border border-neutral-200 p-8 rounded-sm shadow-lg max-w-2xl mx-auto space-y-6">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                          <h3 className="font-syne text-lg font-bold text-neutral-800 uppercase tracking-wide">
                            {isCreatingNew ? '// REGISTER ENDORSEMENT RECORD' : '// EDIT ENDORSEMENT RECORD'}
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTestimonial(null);
                              setIsCreatingNew(false);
                            }}
                            className="p-1 text-neutral-400 hover:text-neutral-800"
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Author Name *</label>
                            <input
                              type="text"
                              value={editingTestimonial.author || ''}
                              onChange={e => setEditingTestimonial(prev => ({ ...prev, author: e.target.value }))}
                              required
                              placeholder="e.g. Aliyu Dangote"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Role / Title *</label>
                            <input
                              type="text"
                              value={editingTestimonial.role || ''}
                              onChange={e => setEditingTestimonial(prev => ({ ...prev, role: e.target.value }))}
                              required
                              placeholder="e.g. Executive Partner"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Company *</label>
                            <input
                              type="text"
                              value={editingTestimonial.company || ''}
                              onChange={e => setEditingTestimonial(prev => ({ ...prev, company: e.target.value }))}
                              required
                              placeholder="e.g. Gombe Asset Trust"
                              className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block font-mono text-[9px] tracking-widest text-neutral-400 uppercase">Endorsement Quote *</label>
                          <textarea
                            value={editingTestimonial.quote || ''}
                            onChange={e => setEditingTestimonial(prev => ({ ...prev, quote: e.target.value }))}
                            required
                            rows={4}
                            placeholder="Written endorsement quotation text"
                            className="w-full bg-neutral-50 border border-neutral-200 px-3 py-2 text-xs focus:outline-none focus:border-accent-gold leading-relaxed"
                          />
                        </div>

                        <div className="pt-4 border-t border-neutral-100 flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTestimonial(null);
                              setIsCreatingNew(false);
                            }}
                            className="px-4 py-2 border border-neutral-200 text-neutral-500 font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-100"
                          >
                            CANCEL
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-accent-gold text-white font-mono text-xs tracking-wider uppercase rounded-sm hover:bg-neutral-900 transition-all flex items-center gap-1.5"
                          >
                            <Save size={12} />
                            SAVE_ENDORSEMENT
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* TESTIMONIAL LISTING */
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.map(t => (
                          <div key={t.id} className="bg-white border border-neutral-200 p-6 rounded-sm shadow-sm hover:border-neutral-300 transition-all flex flex-col justify-between">
                            <div className="space-y-4">
                              <span className="block font-mono text-[8px] text-neutral-400 uppercase tracking-wider mb-2">
                                ID: {t.id.toUpperCase()}
                              </span>
                              <p className="text-xs text-neutral-700 font-light italic leading-relaxed">
                                "{t.quote}"
                              </p>

                              <div className="flex items-center gap-3 border-t border-neutral-100 pt-4 mt-2">
                                <div className="w-8 h-8 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center font-display text-xs font-semibold text-accent-gold">
                                  {t.avatarLetter}
                                </div>
                                <div>
                                  <h4 className="font-display text-xs font-semibold tracking-wider text-neutral-800 uppercase">
                                    {t.author}
                                  </h4>
                                  <p className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
                                    {t.role}, <span className="text-accent-gold">{t.company}</span>
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2 border-t border-neutral-100 pt-3 mt-5">
                              <button
                                onClick={() => {
                                  setEditingTestimonial({ ...t });
                                  setIsCreatingNew(false);
                                }}
                                className="flex-1 py-1.5 border border-neutral-200 hover:border-accent-gold hover:bg-accent-gold/[0.02] text-neutral-600 hover:text-accent-gold font-mono text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1"
                              >
                                <Edit2 size={10} />
                                EDIT
                              </button>
                              <button
                                onClick={() => handleDeleteTestimonial(t.id)}
                                className="p-1.5 border border-neutral-200 hover:border-accent-amber text-neutral-400 hover:text-accent-amber hover:bg-neutral-50 rounded-sm transition-colors"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </main>

          <footer className="py-6 px-6 md:px-12 bg-white border-t border-neutral-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-mono text-[8px] text-neutral-400 tracking-widest uppercase">
              // SECURE SHELL SESSION 128BIT ENCRYPTED // TERMINAL STATUS: OK
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 font-mono text-[9px] tracking-widest text-white bg-neutral-900 rounded-sm hover:bg-accent-gold hover:text-white transition-all cursor-pointer uppercase font-semibold"
            >
              DISCONNECT_SESSION
            </button>
          </footer>
        </div>
      )}
    </div>
  );
}
