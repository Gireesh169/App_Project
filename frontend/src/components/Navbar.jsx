import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Store, Menu, X, UserCheck, Search, ChevronRight, Home, Grid, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, owner } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-header border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="font-bold text-lg text-slate-900 tracking-tight block leading-none">
                  Direct<span className="text-emerald-600">Market</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block mt-0.5">
                  WhatsApp Marketplace
                </span>
              </div>
            </Link>

            {/* Quick Search Input - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
              <input
                type="text"
                placeholder="Search products, stores, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100/80 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            </form>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link
                to="/"
                className={`hover:text-slate-900 transition-colors ${isActive('/') ? 'text-emerald-600 font-semibold' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/products"
                className={`hover:text-slate-900 transition-colors ${isActive('/products') ? 'text-emerald-600 font-semibold' : ''}`}
              >
                Products
              </Link>
              <Link
                to="/categories"
                className={`hover:text-slate-900 transition-colors ${isActive('/categories') ? 'text-emerald-600 font-semibold' : ''}`}
              >
                Categories
              </Link>
              <Link
                to="/about"
                className={`hover:text-slate-900 transition-colors ${isActive('/about') ? 'text-emerald-600 font-semibold' : ''}`}
              >
                About
              </Link>
            </nav>

            {/* Right Action / Owner Portal */}
            <div className="hidden sm:flex items-center gap-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition-all active-tap"
                >
                  <Store className="w-4 h-4 text-emerald-400" />
                  <span>{owner?.storeName || 'My Dashboard'}</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-all active-tap"
                >
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Owner Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 focus:outline-none mobile-touch-target"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Top Search Bar */}
        <div className="lg:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products, stores..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-100/90 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          </form>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3 shadow-xl">
            <nav className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">Home</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">Products Catalog</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                to="/categories"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">Categories</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">About Marketplace</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </nav>

            <div className="pt-2 border-t border-slate-100">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-slate-900 rounded-xl shadow active-tap"
                >
                  <Store className="w-4 h-4 text-emerald-400" />
                  <span>{owner?.storeName || 'Owner Dashboard'}</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-slate-100 border border-slate-200 rounded-xl active-tap"
                >
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Owner Portal Login</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Native Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden flex items-center justify-around py-2 px-2 shadow-lg mobile-bottom-bar">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
            isActive('/') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Home</span>
        </Link>

        <Link
          to="/products"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
            isActive('/products') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Catalog</span>
        </Link>

        <Link
          to="/categories"
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
            isActive('/categories') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Categories</span>
        </Link>

        {isAuthenticated ? (
          <Link
            to="/dashboard"
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              location.pathname.startsWith('/dashboard') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Store className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 font-medium">Store</span>
          </Link>
        ) : (
          <Link
            to="/login"
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive('/login') ? 'text-emerald-600 font-bold' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] mt-0.5 font-medium">Owner Login</span>
          </Link>
        )}
      </nav>
    </>
  );
};

export default Navbar;
