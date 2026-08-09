import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Store, ArrowRight, ShieldCheck, MessageSquare, CheckCircle, Sparkles } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes, storeRes] = await Promise.all([
          api.get('/public/categories'),
          api.get('/public/products?size=8&sortBy=newest'),
          api.get('/public/stores'),
        ]);

        if (catRes.success) setCategories(catRes.data || []);
        if (prodRes.success && prodRes.data) setFeaturedProducts(prodRes.data.content || []);
        if (storeRes.success) setStores(storeRes.data || []);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8 rounded-b-3xl shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Direct Merchant WhatsApp Marketplace
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Discover Quality Products. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
              Connect Directly on WhatsApp.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            Browse multi-vendor product catalogs from verified store owners. Enquire, negotiate, and buy directly through owner WhatsApp numbers with zero middleman fees.
          </p>

          {/* Search Form */}
          <form onSubmit={handleHeroSearch} className="max-w-2xl mx-auto flex items-center bg-white rounded-2xl p-2 shadow-2xl">
            <div className="flex-1 flex items-center pl-4 gap-3 text-slate-400">
              <Search className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search products, categories, or store names..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm text-slate-900 bg-transparent focus:outline-none placeholder-slate-400 py-2.5 font-medium"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
            >
              Search Catalog
            </button>
          </form>

          {/* Quick Metrics Bar */}
          <div className="pt-6 flex flex-wrap justify-center items-center gap-8 text-slate-400 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Verified Store Owners</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Chat</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Optional Price Toggles</span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Popular Categories</h2>
            <p className="text-slate-500 text-sm mt-1">Explore our multi-vendor curated product collections</p>
          </div>
          <Link to="/categories" className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold flex items-center gap-1">
            View All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              to={`/products?categoryId=${cat.id}`}
              className="p-5 bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-500/50 shadow-sm hover:shadow-md transition-all group flex flex-col items-center text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm group-hover:text-emerald-600 transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Featured Products</h2>
            <p className="text-slate-500 text-sm mt-1">Recently added products directly from active sellers</p>
          </div>
          <Link to="/products" className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold flex items-center gap-1">
            Browse Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-slate-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500 font-medium text-sm">No products available at the moment.</p>
          </div>
        )}
      </section>

      {/* Merchant / Store Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Store className="w-4 h-4" />
              Store Merchant Directory
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Featured Store Owners</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every merchant on DirectMarket operates an independent store. Contact individual owners directly on WhatsApp to inquire about bulk ordering, custom specifications, or express shipping.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {stores.slice(0, 2).map((st) => (
                <div key={st.id} className="bg-slate-800/80 border border-slate-700/60 p-4 rounded-2xl flex items-center gap-4">
                  <img
                    src={st.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                    alt={st.storeName}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-white text-sm truncate">{st.storeName}</h4>
                    <p className="text-xs text-slate-400 truncate">Owner: {st.name}</p>
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 mt-1">
                      <MessageSquare className="w-3 h-3" /> {st.whatsappNumber}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Seller Portal Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-emerald-50 border border-emerald-200/80 rounded-3xl p-10 space-y-6">
          <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl mx-auto flex items-center justify-center shadow-lg">
            <Store className="w-7 h-7" />
          </div>
          <div className="max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">Are you a Registered Store Owner?</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Log in with your registered phone number and OTP code to manage your product catalog, toggle price visibility, and update your store details.
            </p>
          </div>
          <div>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-all shadow-md"
            >
              <span>Access Owner Dashboard</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
