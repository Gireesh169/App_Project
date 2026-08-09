import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageSquare, ShieldCheck, Store, CheckCircle, ArrowRight } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Direct Merchant Connection
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Reimagining Multi-Vendor Commerce via Direct WhatsApp Chat
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          DirectMarket is a commercial multi-vendor catalog platform designed to connect buyers directly with authentic store owners without intermediary checkouts, hidden markups, or payment gateways.
        </p>
      </div>

      {/* 3 Pillar Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Direct WhatsApp Ordering</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Clicking 'Buy' or 'Enquire' on any item immediately opens WhatsApp with the exact product details pre-populated to that product's specific owner.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Pre-Verified Store Owners</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Owners do not self-signup. All store accounts are created beforehand by marketplace administration to ensure authentic merchant listings.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Store className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Flexible Price Controls</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Store owners can choose whether to display numerical product pricing or set pricing to 'Contact Seller' for customized and bespoke items.
          </p>
        </div>
      </div>

      {/* For Merchants CTA */}
      <div className="bg-slate-900 text-white rounded-3xl p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
        <div className="space-y-3 max-w-xl">
          <h3 className="text-2xl font-bold">Registered Store Owner Access</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            If your store has been pre-registered by our administrative team, log in using your phone number and OTP to manage your catalog and update WhatsApp details.
          </p>
        </div>
        <Link
          to="/login"
          className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-md shrink-0 flex items-center gap-2"
        >
          <span>Owner Login Portal</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
};

export default AboutPage;
