
import React, { useState, useMemo } from 'react';
import { CATALOG, WHATSAPP_NUMBER } from './constants';
import { CategoryType, Product, CartItem, UserDetails } from './types';
import { askGemini } from './geminiService';

// --- Helper Components ---

const ProductCard: React.FC<{ 
  product: Product; 
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
}> = ({ product, onAddToCart, onViewDetails }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col h-full">
    <div 
      className="relative h-48 sm:h-56 overflow-hidden cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-semibold text-gray-700 shadow-sm border border-gray-200">
        {product.vendor}
      </div>
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-1">
        <h3 
          className="font-bold text-gray-800 text-lg hover:text-blue-600 cursor-pointer transition-colors"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>
        <span className="text-blue-600 font-bold">${product.price}</span>
      </div>
      <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
        {product.description}
      </p>
      <button 
        onClick={() => onAddToCart(product)}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 rounded-xl transition-colors active:scale-95 duration-200"
      >
        Add to Cart
      </button>
    </div>
  </div>
);

const CartDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: (userDetails: UserDetails) => void;
}> = ({ isOpen, onClose, cart, onRemove, onUpdateQty, onCheckout }) => {
  const [step, setStep] = useState<'cart' | 'details'>('cart');
  const [details, setDetails] = useState<UserDetails>({ name: '', phone: '', address: '' });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckout(details);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">
              {step === 'cart' ? 'Your Shopping Bag' : 'Delivery Details'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-6">
            {step === 'cart' ? (
              cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                  <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p className="text-lg">Your bag is empty</p>
                  <button onClick={onClose} className="text-blue-600 font-medium hover:underline">
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                      <div className="flex-grow">
                        <div className="flex justify-between font-medium">
                          <span className="text-gray-800">{item.name}</span>
                          <span className="text-gray-900">${item.price * item.quantity}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{item.vendor}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border rounded-lg bg-gray-50">
                            <button 
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="px-2 py-1 hover:bg-gray-100 disabled:opacity-30"
                              disabled={item.quantity <= 1}
                            >
                              -
                            </button>
                            <span className="px-2 text-sm font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="px-2 py-1 hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={details.name}
                    onChange={(e) => setDetails({ ...details, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                    placeholder="+1 234 567 890"
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                  <textarea 
                    required
                    value={details.address}
                    onChange={(e) => setDetails({ ...details, address: e.target.value })}
                    rows={3}
                    placeholder="123 Shopping St, Retail City"
                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />
                </div>
              </form>
            )}
          </div>

          <div className="p-6 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900">${total}</span>
            </div>
            {step === 'cart' ? (
              <button 
                onClick={() => setStep('details')}
                disabled={cart.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-200"
              >
                Checkout with WhatsApp
              </button>
            ) : (
              <div className="flex gap-3">
                <button 
                  onClick={() => setStep('cart')}
                  className="flex-1 bg-white border border-gray-200 text-gray-700 font-bold py-4 rounded-2xl hover:bg-gray-50"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  form="checkout-form"
                  className="flex-[2] bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-green-200"
                >
                  Confirm & Send
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductModal: React.FC<{
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden relative shadow-2xl flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 rounded-full shadow-md z-10 hover:bg-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="md:w-1/2 h-64 md:h-auto">
          <img src={product.image} className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 p-8">
          <div className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wider">
            {product.category}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h2>
          <p className="text-xs text-gray-400 mb-4">Vendor: {product.vendor}</p>
          <div className="text-3xl font-bold text-gray-900 mb-6">${product.price}</div>
          
          <div className="space-y-4 mb-8">
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
            {product.specs && (
              <div className="flex flex-wrap gap-2">
                {product.specs.map(spec => (
                  <span key={spec} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {spec}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => { onAddToCart(product); onClose(); }}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-2xl transition-all active:scale-95"
          >
            Add to Shopping Bag
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryType | 'All'>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Advanced Filter state
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);

  // AI Assistant state
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Derived Vendors for filtering
  const allVendors = useMemo(() => {
    return Array.from(new Set(CATALOG.map(p => p.vendor))).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    return CATALOG.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
      const matchesVendor = selectedVendors.length === 0 || selectedVendors.includes(p.vendor);
      
      return matchesCategory && matchesSearch && matchesPrice && matchesVendor;
    });
  }, [activeCategory, searchQuery, minPrice, maxPrice, selectedVendors]);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = (details: UserDetails) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartSummary = cart.map(item => `- ${item.name} (x${item.quantity}) - $${item.price * item.quantity}`).join('\n');
    
    const message = `*NEW ORDER - OmniCatalog Pro*\n\n` +
      `*Customer Details:*\n` +
      `Name: ${details.name}\n` +
      `Phone: ${details.phone}\n` +
      `Address: ${details.address}\n\n` +
      `*Order Summary:*\n${cartSummary}\n\n` +
      `*Total: $${total}*\n\n` +
      `Please confirm my order. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    setCart([]);
    setIsCartOpen(false);
  };

  const handleAskAi = async () => {
    if (!aiMessage.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    
    const catalogContext = CATALOG.map(p => `${p.name} ($${p.price}) in ${p.category}`).join(', ');
    const res = await askGemini(aiMessage, catalogContext);
    
    setAiResponse(res);
    setIsAiLoading(false);
  };

  const toggleVendor = (vendor: string) => {
    setSelectedVendors(prev => 
      prev.includes(vendor) ? prev.filter(v => v !== vendor) : [...prev, vendor]
    );
  };

  const clearFilters = () => {
    setMinPrice(0);
    setMaxPrice(5000);
    setSelectedVendors([]);
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white shadow-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-gray-900">OMNICATALOG</h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Premium Marketplace</p>
            </div>
          </div>

          <div className="flex-grow max-w-md w-full flex gap-2">
            <div className="relative flex-grow">
              <input 
                type="text" 
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none border border-transparent"
              />
              <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button 
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`p-3 rounded-2xl transition-all border ${
                isFilterPanelOpen || minPrice > 0 || maxPrice < 5000 || selectedVendors.length > 0
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200'
              }`}
              title="Advanced Filters"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsAiOpen(true)}
              className="p-3 hover:bg-gray-100 rounded-2xl transition-colors relative text-blue-600 border border-blue-50"
              title="AI Shopping Assistant"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-3 bg-gray-900 text-white hover:bg-gray-800 rounded-2xl transition-all shadow-lg relative"
              title="View Cart"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Advanced Filter Panel */}
      {isFilterPanelOpen && (
        <div className="bg-white border-b border-gray-100 p-6 shadow-inner animate-in slide-in-from-top duration-300">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Price Range */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Price Range</h4>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">Min Price</label>
                  <input 
                    type="number" 
                    value={minPrice}
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">Max Price</label>
                  <input 
                    type="number" 
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="5000"
                  />
                </div>
              </div>
            </div>

            {/* Vendors */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Vendors</h4>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                {allVendors.map(vendor => (
                  <button
                    key={vendor}
                    onClick={() => toggleVendor(vendor)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      selectedVendors.includes(vendor)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {vendor}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col justify-end gap-2">
              <button 
                onClick={clearFilters}
                className="w-full py-2 text-sm text-gray-500 hover:text-gray-800 font-medium text-center"
              >
                Reset All Filters
              </button>
              <button 
                onClick={() => setIsFilterPanelOpen(false)}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all"
              >
                Close & View Results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 hide-scrollbar mb-8">
          {['All', ...Object.values(CategoryType)].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border ${
                activeCategory === cat 
                ? 'bg-gray-900 text-white border-gray-900 shadow-lg' 
                : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hero Section (Only on "All" category with no filters) */}
        {activeCategory === 'All' && searchQuery === '' && minPrice === 0 && maxPrice === 5000 && selectedVendors.length === 0 && (
          <div className="mb-12 relative h-64 md:h-96 rounded-3xl overflow-hidden bg-gray-900">
            <img 
              src="https://picsum.photos/seed/hero/1200/600" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Discover Extraordinary.</h2>
              <p className="text-gray-200 md:text-xl max-w-lg mb-8">From latest tech to home essentials, we bring the best vendors to your doorstep.</p>
              <button 
                onClick={() => {
                  const el = document.getElementById('catalog-grid');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-gray-900 font-bold px-8 py-3 rounded-2xl hover:bg-gray-100 transition-colors"
              >
                Explore Collection
              </button>
            </div>
          </div>
        )}

        {/* Filter Summary */}
        {(minPrice > 0 || maxPrice < 5000 || selectedVendors.length > 0 || searchQuery !== '') && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-gray-400 mr-2 uppercase tracking-tight">Active Filters:</span>
            {searchQuery && (
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2">
                "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-900">×</button>
              </span>
            )}
            {(minPrice > 0 || maxPrice < 5000) && (
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2">
                ${minPrice} - ${maxPrice}
                <button onClick={() => { setMinPrice(0); setMaxPrice(5000); }} className="text-gray-400 hover:text-gray-900">×</button>
              </span>
            )}
            {selectedVendors.map(v => (
              <span key={v} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2">
                {v}
                <button onClick={() => toggleVendor(v)} className="text-gray-400 hover:text-gray-900">×</button>
              </span>
            ))}
            <button onClick={clearFilters} className="text-xs text-blue-600 font-bold hover:underline ml-2">Clear All</button>
          </div>
        )}

        {/* Product Grid */}
        <div id="catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">No products found matching your current filters.</p>
            <button 
              onClick={clearFilters}
              className="mt-4 bg-gray-100 px-6 py-2 rounded-xl text-gray-700 font-medium hover:bg-gray-200"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white font-bold text-xs">OC</div>
            <span className="font-bold text-gray-500 uppercase tracking-widest text-sm">OmniCatalog Pro</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-gray-900">About Us</a>
            <a href="#" className="hover:text-gray-900">Shipping Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
            <a href="#" className="hover:text-gray-900">Contact Support</a>
          </div>
          <p className="text-xs text-gray-400">© 2024 OmniCatalog Marketplace. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQty={handleUpdateQty}
        onCheckout={handleCheckout}
      />

      <ProductModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* AI Assistant Overlay */}
      {isAiOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsAiOpen(false)} />
          <div className="bg-white w-full max-w-lg md:rounded-3xl shadow-2xl overflow-hidden relative flex flex-col h-[80vh] md:h-[600px]">
            <div className="p-4 border-b bg-blue-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">OmniAI Assistant</h3>
                  <p className="text-[10px] uppercase opacity-80">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="p-1 hover:bg-white/10 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              <div className="bg-gray-100 rounded-2xl rounded-tl-none p-4 max-w-[85%] text-sm text-gray-700">
                Hi there! I can help you find the perfect phone, laptop, furniture, or cosmetics. What are you looking for today?
              </div>

              {aiResponse && (
                <div className="bg-blue-50 border border-blue-100 rounded-2xl rounded-tl-none p-4 max-w-[95%] text-sm text-gray-800 prose prose-sm">
                  <div dangerouslySetInnerHTML={{ __html: aiResponse.replace(/\n/g, '<br/>') }} />
                </div>
              )}

              {isAiLoading && (
                <div className="flex gap-2 p-4">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                </div>
              )}
            </div>

            <div className="p-4 border-t bg-gray-50">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAskAi()}
                  placeholder="Ask about pricing, specs, or advice..."
                  className="flex-grow px-4 py-3 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  onClick={handleAskAi}
                  disabled={isAiLoading}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-3 rounded-2xl transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
