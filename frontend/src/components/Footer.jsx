import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, ShieldCheck, Sparkles, Store } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Proposition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-800">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base mb-1">Direct WhatsApp Inquiry</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Connect instantly with verified product sellers. Deal directly with zero middleman commissions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base mb-1">Verified Store Owners</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Every merchant account is pre-screened and created by marketplace administration.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base mb-1">Transparent Product Catalog</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Browse complete product specifications, high-res image galleries, and custom price options.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-900 font-bold">
                <ShoppingBag className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Direct<span className="text-emerald-400">Market</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              The professional multi-vendor catalog connecting buyers and authentic store owners straight on WhatsApp.
            </p>
          </div>

          {/* Col 2: Marketplace Links */}
          <div>
            <h5 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Marketplace</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/products" className="hover:text-emerald-400 transition-colors">Browse Products</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-emerald-400 transition-colors">All Categories</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">About Our Platform</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Categories */}
          <div>
            <h5 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Categories</h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/products?categoryId=1" className="hover:text-emerald-400 transition-colors">Fashion & Apparel</Link>
              </li>
              <li>
                <Link to="/products?categoryId=2" className="hover:text-emerald-400 transition-colors">Handmade & Crafts</Link>
              </li>
              <li>
                <Link to="/products?categoryId=3" className="hover:text-emerald-400 transition-colors">Electronics & Gadgets</Link>
              </li>
              <li>
                <Link to="/products?categoryId=4" className="hover:text-emerald-400 transition-colors">Home & Living</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Store Owners */}
          <div>
            <h5 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Store Owners</h5>
            <p className="text-slate-400 text-sm mb-4">
              Registered store owners can manage inventory, price visibility, and store details.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
            >
              <Store className="w-4 h-4" />
              <span>Owner Login Portal</span>
            </Link>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} DirectMarket Commercial Marketplace. All rights reserved.</p>
          <p className="text-slate-500">Direct Merchant WhatsApp Connections</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
