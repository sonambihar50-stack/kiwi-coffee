import React, { useState } from 'react';
import { ShoppingCart, LogIn, UserPlus, Globe, Search, Facebook, Twitter, Instagram, Mail, Phone, MapPin, Coffee, Zap, Award, X, Trash2, ArrowRight, Package, Clock, ShieldCheck, User, LogOut, ChevronDown, Heart, Star, MessageSquare } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useSearch } from '../context/SearchContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
];

export const TopBar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  
  return (
    <div className="bg-[#f8f8f8] border-b py-2 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-[10px] uppercase font-bold text-gray-500 tracking-wider">
        <div className="flex gap-4">
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors"
            >
              <span>{languages.find(l => l.code === language)?.label}</span>
              <ChevronDown size={10} />
            </button>
            {showLangMenu && (
              <div className="absolute top-full left-0 mt-2 bg-white border border-zinc-100 shadow-xl rounded-lg py-2 z-[60] min-w-[120px]">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as any);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-zinc-50 transition-colors ${language === lang.code ? 'text-amber-700 bg-amber-50' : 'text-zinc-600'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
            <span>INR</span>
            <span className="font-bold">₹</span>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          {isAuthenticated ? (
            <div className="flex gap-6 items-center">
              <Link to="/account" className="hover:text-black transition-colors flex items-center gap-1">
                <User size={12} />
                <span>{user?.name}</span>
              </Link>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout} 
            className="hover:text-black transition-colors flex items-center gap-1"
          >
            <LogOut size={12} />
            <span>{t('logout')}</span>
          </motion.button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1 hover:text-black transition-colors">
              <LogIn size={12} />
              <span>{t('login')}</span>
            </Link>
          )}
          <Link to="/cart" className="flex items-center gap-1 hover:text-black transition-colors">
            <ShoppingCart size={12} />
            <span>{t('basket')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const Navbar = () => {
  const { searchQuery, setSearchQuery } = useSearch();
  const { cart } = useCart();
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  return (
    <nav className="bg-white sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16 sm:h-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-900 flex items-center justify-center rounded-sm">
             <span className="text-white font-bold text-lg sm:text-xl">K</span>
          </div>
          <div className="hidden xs:block">
            <h1 className="font-bold text-lg sm:text-xl uppercase tracking-tighter leading-none text-zinc-900">Kiwi</h1>
            <p className="text-[8px] sm:text-[10px] uppercase font-medium text-amber-700 tracking-widest">coffee lab</p>
          </div>
        </Link>

        {/* Desktop Links (Hidden on small screens) */}
        <div className="hidden lg:flex gap-8 text-[10px] font-black uppercase tracking-widest text-[#1a1a1a]">
          <Link to="/" className="hover:text-amber-700 transition-all">{t('home')}</Link>
          <Link to="/coffee" className="hover:text-amber-700 transition-all">{t('coffee')}</Link>
          <Link to="/equipment" className="hover:text-amber-700 transition-all">{t('equipment')}</Link>
          <Link to="/knowledge" className="hover:text-amber-700 transition-all">{t('knowledge')}</Link>
          <Link to="/about" className="hover:text-amber-700 transition-all">{t('about')}</Link>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          {/* Search Bar - Expanded on Desktop/Tablet */}
          <div className={`hidden sm:block relative ${isSearchOpen ? 'w-64' : 'w-48'} transition-all`}>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search')} 
              className="w-full bg-zinc-100 border-none px-4 py-2 pr-10 text-xs focus:ring-1 focus:ring-amber-700 rounded-full transition-all"
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setIsSearchOpen(false)}
            />
            <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          <div className="flex items-center gap-2">
            {!isAuthenticated ? (
              <Link to="/login" className="text-zinc-600 hover:text-amber-700 transition-colors uppercase text-[10px] font-black tracking-widest hidden sm:block">
                {t('login').split(' / ')[0]}
              </Link>
            ) : (
              <Link to="/account" className="p-2 text-zinc-600 hover:text-amber-700 transition-colors">
                <User size={18} />
              </Link>
            )}

            <Link to="/cart" className="relative group p-2">
               <ShoppingCart size={20} className="text-zinc-600 group-hover:text-amber-700 transition-colors" />
               <AnimatePresence>
                 {cart.length > 0 && (
                   <motion.div 
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     exit={{ scale: 0 }}
                     className="absolute top-1 right-1 bg-amber-700 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-lg"
                   >
                     {cart.length}
                   </motion.div>
                 )}
               </AnimatePresence>
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-zinc-600 hover:text-amber-700 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Coffee size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search - Bottom of Navbar on toggle */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-zinc-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
               <div className="relative">
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder={t('search')} 
                   className="w-full bg-zinc-50 border border-zinc-200 px-4 py-3 pr-10 text-sm focus:ring-1 focus:ring-amber-700 rounded-xl transition-all"
                 />
                 <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
               </div>
               
               <div className="flex flex-col gap-4 text-xs font-black uppercase tracking-[0.2em] text-[#1a1a1a]">
                  <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-700 py-2 border-b border-zinc-50">{t('home')}</Link>
                  <Link to="/coffee" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-700 py-2 border-b border-zinc-50">{t('coffee')}</Link>
                  <Link to="/equipment" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-700 py-2 border-b border-zinc-50">{t('equipment')}</Link>
                  <Link to="/knowledge" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-700 py-2 border-b border-zinc-50">{t('knowledge')}</Link>
                  <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-amber-700 py-2">{t('about')}</Link>
               </div>

               {!isAuthenticated && (
                 <Link 
                   to="/login" 
                   onClick={() => setIsMobileMenuOpen(false)}
                   className="w-full bg-zinc-900 text-white text-center py-4 rounded-xl text-[10px] font-black uppercase tracking-widest"
                 >
                   {t('login')}
                 </Link>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const SubNavbar = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-zinc-900 text-zinc-200 sticky top-[64px] sm:top-[80px] z-40 border-t border-zinc-800/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-start md:justify-center gap-6 md:gap-12 h-10 sm:h-12 overflow-x-auto whitespace-nowrap no-scrollbar">
          <Link to="/" className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-amber-600">{t('home')}</Link>
          <Link to="/coffee" className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-amber-600">{t('coffee')}</Link>
          <Link to="/equipment" className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-amber-600">{t('equipment')}</Link>
          <Link to="/knowledge" className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-amber-600">{t('knowledge')}</Link>
          <Link to="/about" className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-amber-600">{t('about')}</Link>
        </div>
      </div>
    </div>
  );
};

export const CartPage = () => {
  const { cart, removeFromCart, total, checkout } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { t } = useLanguage();
  const [checkingOut, setCheckingOut] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=cart');
      return;
    }

    if (!showAddressForm) {
      setShowAddressForm(true);
      return;
    }

    if (!address || !phone) {
      alert("Please provide both shipping address and contact number.");
      return;
    }

    setCheckingOut(true);
    await checkout({ address, phone });
    setCheckingOut(false);
    navigate('/account');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-bold italic serif tracking-tight">{t('basket')}</h2>
        <div className="h-px bg-zinc-200 flex-grow"></div>
        <span className="text-zinc-400 font-mono text-sm">({cart.length} {t('items').toUpperCase()})</span>
      </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-zinc-50 border border-dashed rounded-xl">
            <ShoppingCart size={48} className="mx-auto text-zinc-300 mb-4" />
            <p className="text-zinc-500 font-medium mb-6">{t('empty_cart')}</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/" className="inline-block bg-amber-900 text-white px-8 py-3 font-bold uppercase text-sm tracking-widest hover:bg-amber-800 transition-colors">
                {t('view_all')}
              </Link>
            </motion.div>
          </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {!showAddressForm ? (
              cart.map((item) => (
                <motion.div 
                  layout
                  key={item.cartId || item.id} 
                  className="flex gap-6 p-6 bg-white border border-zinc-100 hover:border-zinc-200 transition-all rounded-lg group shadow-sm"
                >
                  <div className="w-24 h-24 flex-shrink-0 bg-zinc-100 rounded overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-bold text-lg text-zinc-900 mb-1">{item.name}</h3>
                      <p className="text-xs text-zinc-500 line-clamp-1">{item.description}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-amber-900">₹ {item.price}</span>
                      <button 
                        onClick={() => removeFromCart(item.cartId || item.id)}
                        className="text-zinc-400 hover:text-red-600 transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-zinc-50 p-10 rounded-2xl border border-zinc-200"
              >
                <div className="flex items-center gap-2 mb-8">
                  <Package className="text-amber-700" />
                  <h3 className="text-2xl font-bold italic serif">Delivery Details</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">{t('address')}</label>
                    <textarea 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={3}
                      className="w-full bg-white border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 focus:border-transparent transition-all outline-none"
                      placeholder="e.g. 22 Queen Street, Auckland Central, 1010"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">{t('phone')}</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-zinc-200 p-4 pl-12 rounded-xl focus:ring-2 focus:ring-amber-700 focus:border-transparent transition-all outline-none"
                        placeholder="+64 21 XXX XXXX"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowAddressForm(false)}
                    className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-amber-700"
                  >
                    ← Back to basket
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-zinc-900 text-zinc-100 p-8 rounded-xl sticky top-24 shadow-xl">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                Order Summary
              </h3>
              <div className="space-y-4 mb-8 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span>₹ {total}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span className="text-emerald-400 font-bold">FREE</span>
                </div>
                <div className="h-px bg-zinc-800 my-4"></div>
                <div className="flex justify-between text-xl font-bold">
                  <span>{t('total')}</span>
                  <span>₹ {total}</span>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-zinc-700 text-white py-4 font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group"
              >
                {checkingOut ? (
                  "Processing..."
                ) : (
                  <>
                    {!isAuthenticated ? t('login') : showAddressForm ? t('submit') : t('checkout')}
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                <ShieldCheck size={14} />
                Secure Checkout Powered by Kiwi
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const AccountPage = () => {
  const { orders } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { user, logout, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('orders');
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold serif mb-4">Please login to view your account</h2>
        <Link to="/login" className="bg-zinc-900 text-white px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest">Login Now</Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border p-8 rounded-2xl shadow-sm mb-8">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-amber-50 shadow-xl">
                  {user?.name.charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1.5 rounded-full border-2 border-white" title="Gold Member">
                  <Award size={14} fill="currentColor" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 leading-tight">{user?.name}</h2>
              <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest mt-1">Gold Member</p>
              <div className="mt-6 w-full flex items-center gap-2 bg-amber-50 p-3 rounded-xl border border-amber-100">
                 <Zap size={18} className="text-amber-700" />
                 <div className="text-left">
                   <p className="text-[10px] uppercase font-bold text-amber-900 tracking-wider">Rewards Points</p>
                   <p className="text-lg font-black text-amber-900">1,240 <span className="text-[10px] font-normal uppercase">pts</span></p>
                 </div>
              </div>
            </div>
          </div>
          
          <nav className="space-y-2">
             {[
               { id: 'orders', label: t('orders'), icon: Package },
               { id: 'wishlist', label: 'Wishlist', icon: Heart },
               { id: 'profile', label: t('profile'), icon: UserPlus },
               { id: 'addresses', label: t('address').split(' ')[0], icon: MapPin },
               { id: 'logout', label: t('logout'), icon: LogOut, danger: true },
             ].map((tab) => (
               <button
                 key={tab.id}
                 onClick={() => tab.id === 'logout' ? handleLogout() : setActiveTab(tab.id)}
                 className={`w-full flex items-center gap-3 font-bold p-4 rounded-xl transition-all ${
                   activeTab === tab.id 
                   ? 'bg-zinc-900 text-white shadow-lg translate-x-2' 
                   : tab.danger ? 'text-zinc-400 hover:text-red-500 hover:bg-red-50' : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                 }`}
               >
                 <tab.icon size={18} />
                 <span className="text-sm uppercase tracking-wider">{tab.label}</span>
               </button>
             ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-4xl font-bold italic serif">{t('orders')}</h2>
                <div className="h-px bg-zinc-200 flex-grow"></div>
              </div>
              
              {orders.length === 0 ? (
                <div className="text-center py-24 bg-zinc-50 border border-dashed rounded-3xl">
                  <Clock size={64} className="mx-auto text-zinc-300 mb-6" />
                  <p className="text-zinc-400 font-medium text-lg">{t('no_orders')}</p>
                  <Link to="/" className="inline-block mt-8 bg-amber-900 text-white px-10 py-3 font-bold uppercase text-xs tracking-widest rounded-full hover:bg-amber-800 transition-all">
                    {t('view_all')}
                  </Link>
                </div>
              ) : (
                <div className="space-y-8">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                      <div className="bg-zinc-50 p-6 border-b border-zinc-100 flex flex-wrap justify-between items-center gap-6">
                        <div className="flex gap-10">
                          <div>
                            <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1 tracking-widest">Date Placed</p>
                            <p className="text-sm font-bold text-zinc-800">{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1 tracking-widest">Order Total</p>
                            <p className="text-sm font-bold text-amber-900">₹ {order.total}</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-zinc-400 mb-1 tracking-widest">Order ID</p>
                            <p className="text-sm font-mono font-bold text-zinc-700">#KW-{order.id.toString().padStart(6, '0')}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100">
                          <ShieldCheck size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest leading-none">{order.status}</span>
                        </div>
                      </div>
                      <div className="p-8">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                               {order.items.map((item: any, i: number) => (
                                 <div key={i} className="flex items-center gap-4 group/item">
                                    <div className="w-16 h-16 bg-zinc-100 rounded-xl overflow-hidden border border-zinc-100 group-hover/item:scale-105 transition-transform">
                                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-zinc-900 text-sm">{item.name}</h4>
                                      <p className="text-[10px] text-zinc-400 font-bold uppercase">₹ {item.price}</p>
                                    </div>
                                 </div>
                               ))}
                            </div>
                            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
                               <h4 className="text-[10px] uppercase font-black tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                                 <MapPin size={12} /> Shipping Address
                               </h4>
                               <p className="text-sm font-bold text-zinc-800">{user?.name}</p>
                               <p className="text-sm text-zinc-500">{user?.address || 'No address set'}</p>
                               <p className="text-sm text-zinc-500">{user?.phone || 'No phone set'}</p>
                               <button className="mt-6 text-[10px] font-black uppercase text-amber-700 tracking-widest hover:underline">Track Package</button>
                            </div>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'wishlist' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-4xl font-bold italic serif">My Wishlist</h2>
                <div className="h-px bg-zinc-200 flex-grow"></div>
                <span className="text-zinc-400 font-mono text-sm">({wishlist.length} {t('items').toUpperCase()})</span>
              </div>
              
              {wishlist.length === 0 ? (
                <div className="text-center py-24 bg-zinc-50 border border-dashed rounded-3xl">
                  <Heart size={64} className="mx-auto text-zinc-300 mb-6" />
                  <p className="text-zinc-400 font-medium text-lg">Your wishlist is empty</p>
                  <Link to="/" className="inline-block mt-8 bg-amber-900 text-white px-10 py-3 font-bold uppercase text-xs tracking-widest rounded-full hover:bg-amber-800 transition-all">
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {wishlist.map((product) => (
                    <div key={product.id} className="relative">
                       <ProductCard product={product} />
                       <button 
                         onClick={() => removeFromWishlist(product.id)}
                         className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur shadow-md rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all z-10"
                         title="Remove from wishlist"
                       >
                         <X size={18} />
                       </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <h2 className="text-4xl font-bold italic serif mb-10">User Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Full Name', value: user?.name },
                  { label: 'Email', value: user?.email },
                  { label: 'Phone', value: user?.phone || 'Not set' },
                  { label: 'Joined', value: 'May 4, 2024' },
                  { label: 'Tier', value: 'Gold Status' }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-zinc-100 rounded-2xl">
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">{item.label}</p>
                    <p className="text-lg font-bold text-zinc-900">{item.value}</p>
                  </div>
                ))}
              </div>
              <button className="bg-zinc-900 text-white px-8 py-3 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-zinc-800 shadow-lg">Save Changes</button>
            </motion.div>
          )}

          {activeTab === 'addresses' && (
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-4xl font-bold italic serif mb-10">Shipping Addresses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 border-2 border-amber-200 bg-amber-50 rounded-3xl relative">
                    <div className="absolute top-6 right-6 text-amber-700">
                      <ShieldCheck size={24} />
                    </div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-amber-700 mb-4">Primary Address</p>
                    <p className="text-lg font-bold text-zinc-900">Default</p>
                    <p className="text-sm text-zinc-500 mt-2">{user?.address || 'No address set'}</p>
                  </div>
                  <div className="p-8 border-2 border-dashed border-zinc-200 rounded-3xl flex flex-col items-center justify-center text-zinc-400 hover:bg-zinc-50 hover:border-zinc-300 transition-all cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                      <UserPlus size={20} />
                    </div>
                    <p className="font-bold text-sm uppercase tracking-widest leading-none">Add New Address</p>
                  </div>
                </div>
             </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect');
      navigate(redirect === 'cart' ? '/cart' : '/account');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border p-12 rounded-3xl shadow-xl"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold italic serif mb-2">{t('login')}</h2>
          <p className="text-zinc-500 text-sm font-medium">Please enter your details to login.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#9CA3AF] mb-2">{t('search')}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-[#9CA3AF] mb-2">{t('password')}</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-amber-700 transition-all shadow-lg"
          >
            {t('login').split(' / ')[0]}
          </motion.button>
        </form>
        <div className="mt-8 text-center text-sm text-zinc-500">
          Don't have an account? <Link to="/signup" className="text-amber-700 font-bold hover:underline">Sign up</Link>
        </div>
      </motion.div>
    </div>
  );
};

export const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await signup(name, email, password);
    if (success) navigate('/account');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border p-12 rounded-3xl shadow-xl"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold italic serif mb-2">Join the Lab</h2>
          <p className="text-zinc-500 text-sm font-medium">Start your specialty coffee journey today.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Full Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 outline-none transition-all"
              placeholder="Full Name"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 p-4 rounded-xl focus:ring-2 focus:ring-amber-700 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-lg">
            Create Account
          </button>
        </form>
        <div className="mt-8 text-center text-sm text-zinc-500">
          Already have an account? <Link to="/login" className="text-amber-700 font-bold hover:underline">Login</Link>
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => (
  <div className="relative h-[600px] overflow-hidden bg-black text-white">
    <img 
      src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920&h=1080" 
      alt="Kiwi Coffee Banner" 
      className="absolute inset-0 w-full h-full object-cover opacity-70"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
    <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
      <div className="max-w-xl">
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-amber-400 font-bold mb-4 tracking-widest uppercase text-sm"
        >
          Specialty Coffee Roasters
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl font-bold mb-6 leading-tight"
        >
          KIWI COFFEE<br/>REVOLUTION
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 text-lg mb-8 leading-relaxed"
        >
          Discover a new era of coffee craftsmanship. We source exclusively from high-altitude farms to bring you a revolution in every cup, roasted to perfection in our Auckland lab.
        </motion.p>
        <Link to="/story">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 font-bold uppercase transition-colors"
          >
            {useLanguage().t('read_more')} <span>&rsaquo;</span>
          </motion.button>
        </Link>
      </div>
    </div>
  </div>
);

export const ProductReviewsModal: React.FC<{ product: any; isOpen: boolean; onClose: () => void }> = ({ product, isOpen, onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState<any[]>([
    { id: 1, user: 'Arjun K.', rating: 5, comment: 'Best single origin I\'ve tried in years. Extraordinary clarity.', date: '2 days ago' },
    { id: 2, user: 'Sarah M.', rating: 4, comment: 'Beautiful roast profile. A bit pricey but worth every rupee.', date: '1 week ago' },
    { id: 3, user: 'Dev P.', rating: 5, comment: 'The packaging itself is a work of art. The coffee? Even better.', date: '2 weeks ago' },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    const newReview = {
      id: Date.now(),
      user: user?.name || 'Anonymous',
      rating,
      comment,
      date: 'Just now'
    };
    setReviews([newReview, ...reviews]);
    setComment('');
    setRating(5);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="p-8 border-b flex justify-between items-center bg-zinc-50/50">
              <div>
                <h3 className="text-2xl font-black italic serif text-zinc-900">{product.name}</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">User Reviews & Ratings</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-zinc-200 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-10 custom-scrollbar">
              {/* Write a Review Section */}
              {isAuthenticated ? (
                <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-2xl">
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <MessageSquare size={18} className="text-amber-800" />
                    Share Your Experience
                  </h4>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          type="button"
                          onClick={() => setRating(star)}
                          className={`transition-colors ${star <= rating ? 'text-amber-500' : 'text-zinc-300'}`}
                        >
                          <Star size={24} fill={star <= rating ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                    <textarea 
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="What did you think of our beans?"
                      className="w-full bg-white border rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all border-zinc-200 min-h-[100px]"
                      required
                    />
                    <button 
                      type="submit"
                      className="bg-zinc-900 text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-amber-900 transition-all shadow-lg"
                    >
                      Post Review
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6 bg-zinc-50 border border-dashed rounded-2xl">
                  <p className="text-zinc-500 text-sm">Please <Link to="/login" className="text-amber-700 font-bold underline" onClick={onClose}>login</Link> to write a review.</p>
                </div>
              )}

              {/* Reviews List */}
              <div className="space-y-8">
                {reviews.map((rev) => (
                  <div key={rev.id} className="group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-black text-sm text-zinc-900">{rev.user}</p>
                        <div className="flex gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              size={12} 
                              className={star <= rev.rating ? 'text-amber-500' : 'text-zinc-200'} 
                              fill={star <= rev.rating ? 'currentColor' : 'none'} 
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">{rev.date}</span>
                    </div>
                    <p className="text-zinc-600 text-sm leading-relaxed italic">"{rev.comment}"</p>
                    <div className="h-px bg-zinc-100 mt-8 group-last:hidden"></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const FeatureCards = () => (
  <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      { title: "Espresso Coffee", subtitle: "Strong & Intense", desc: "Our darkest roast with a rich caramel crema and hints of dark chocolate.", icon: Coffee },
      { title: "Brewed Perfection", subtitle: "Aromatic Blends", desc: "Slow-roasted beans processed using artisan techniques for maximum clarity.", icon: Zap },
      { title: "Vittoria Selection", subtitle: "Global Origins", desc: "Hand-picked cherries from the volcanic soils of Central America.", icon: Award }
    ].map((feature, i) => (
      <motion.div 
        key={i} 
        whileHover={{ scale: 1.02, y: -5 }}
        className="flex gap-4 p-6 border border-zinc-100 hover:border-amber-200 transition-all cursor-pointer group bg-zinc-50/50"
      >
        <div className="w-12 h-12 flex-shrink-0 bg-white border border-zinc-200 flex items-center justify-center text-amber-800 group-hover:bg-amber-800 group-hover:text-white transition-colors">
          <feature.icon size={24} />
        </div>
        <div>
           <p className="text-[10px] uppercase text-amber-700 font-bold mb-1 tracking-wider">{feature.subtitle}</p>
           <h3 className="font-bold text-lg mb-2 text-zinc-900 group-hover:text-amber-800 transition-colors">{feature.title}</h3>
           <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

export const ProductCard: React.FC<{ product: any }> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showReviews, setShowReviews] = useState(false);
  const shareUrl = window.location.href;
  const shareText = `Check out this amazing ${product.name} at Kiwi Coffee Lab!`;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    toggleWishlist(product);
  };

  return (
    <>
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -12, 
        scale: 1.02,
        transition: { duration: 0.4, ease: "easeOut" } 
      }}
      className="bg-white border hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] hover:border-amber-100 transition-all duration-300 group flex flex-col h-full rounded-sm"
    >
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        
        {/* Share & Wishlist Overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-16 group-hover:translate-x-0 transition-transform duration-500 ease-out">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleWishlistToggle}
            className={`w-10 h-10 bg-white border flex items-center justify-center transition-all shadow-md rounded-full ${isInWishlist(product.id) ? 'text-red-500 border-red-500 bg-red-50' : 'text-zinc-600 border-zinc-200 hover:text-red-500 hover:border-red-500'}`}
            title={isInWishlist(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
          </motion.button>
          <motion.a 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-amber-700 hover:border-amber-700 transition-all shadow-md rounded-full"
            title="Share on Twitter"
          >
            <Twitter size={16} />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-amber-700 hover:border-amber-700 transition-all shadow-md rounded-full"
            title="Share on Facebook"
          >
            <Facebook size={16} />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={`https://www.instagram.com/`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-amber-700 hover:border-amber-700 transition-all shadow-md rounded-full"
            title="Share on Instagram"
          >
            <Instagram size={16} />
          </motion.a>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-900 border-b-2 border-amber-900/20 pb-1">{product.category}</span>
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded text-amber-700">
               <Star size={10} fill="currentColor" />
               <span className="text-[10px] font-black">4.8</span>
            </div>
          </div>
          <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-amber-900 transition-colors">{product.name}</h3>
          <p className="text-sm text-gray-500 leading-relaxed italic line-clamp-2">{product.description}</p>
          
          <button 
            onClick={(e) => { e.preventDefault(); setShowReviews(true); }}
            className="mt-4 flex items-center gap-2 text-zinc-400 hover:text-amber-700 transition-colors text-[10px] font-bold uppercase tracking-widest"
          >
            <MessageSquare size={14} />
            Read user reviews &rsaquo;
          </button>
        </div>
        <div className="flex justify-between items-center border-t border-zinc-100 pt-6 mt-auto">
          <span className="font-black text-xl text-amber-900 tracking-tight">₹ {product.price}</span>
          <motion.button 
            whileHover={{ 
              scale: 1.08, 
              backgroundColor: "#78350f",
              boxShadow: "0 10px 20px -10px rgba(120, 53, 15, 0.5)"
            }}
            whileTap={{ scale: 0.92 }}
            onClick={() => addToCart(product)}
            className="bg-zinc-900 text-white px-5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-full shadow-lg"
          >
            {useLanguage().t('add_to_cart')}
          </motion.button>
        </div>
      </div>
    </motion.div>
    <ProductReviewsModal 
      product={product} 
      isOpen={showReviews} 
      onClose={() => setShowReviews(false)} 
    />
    </>
  );
};

export const Footer = () => (
  <footer className="bg-[#2a2a2a] text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2">Contact Us</h4>
        <div className="space-y-4 text-sm text-gray-400">
          <div className="flex gap-3">
            <MapPin size={18} className="text-amber-700" />
            <p>108, Indiranagar Double Rd<br/>Bengaluru, Karnataka 560038, India</p>
          </div>
          <div className="flex gap-3">
            <Phone size={18} className="text-amber-700" />
            <p>Receptionist<br/>+64 9 123 4567</p>
          </div>
          <div className="flex gap-3">
            <Mail size={18} className="text-amber-700" />
            <p>Customer Care:<br/>orders@kiwicoffee.nz</p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2">f Facebook</h4>
        <div className="space-y-4 text-xs text-gray-400">
           <p className="italic">"Lorem ipsum dolor sit amet consectetur adipiscing elit. Etiam egestas nulla sit amet"</p>
           <p className="text-gray-500">March 6, 2013</p>
           <p className="italic">"Lorem ipsum dolor sit amet consectetur adipiscing elit. Etiam egestas nulla sit amet"</p>
           <p className="text-gray-500">March 6, 2013</p>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2">t Twitter</h4>
        <div className="space-y-4 text-xs text-gray-400">
           <p className="italic">"Lorem ipsum dolor sit amet consectetur adipiscing elit. Etiam egestas nulla sit amet"</p>
           <p className="text-gray-500">March 6, 2013</p>
           <p className="italic">"Lorem ipsum dolor sit amet consectetur adipiscing elit. Etiam egestas nulla sit amet"</p>
           <p className="text-gray-500">March 6, 2013</p>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6 border-b border-gray-700 pb-2">News Letter</h4>
        <p className="text-xs text-gray-400 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div className="space-y-2">
          <input type="text" placeholder="Enter your Name..." className="w-full bg-white px-4 py-2 text-xs text-black" />
          <input type="email" placeholder="Enter your email address..." className="w-full bg-white px-4 py-2 text-xs text-black" />
          <button className="bg-amber-700 hover:bg-amber-800 px-6 py-2 text-xs font-bold uppercase transition-colors">Sign Up</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
      <p>Copyright © 2026 Kiwi Coffee Lab. All Rights Reserved</p>
      <div className="flex gap-4 mt-4 md:mt-0">
        <Facebook size={16} className="cursor-pointer hover:text-amber-600 transition-colors" />
        <Twitter size={16} className="cursor-pointer hover:text-amber-600 transition-colors" />
        <Instagram size={16} className="cursor-pointer hover:text-amber-600 transition-colors" />
      </div>
    </div>
  </footer>
);
