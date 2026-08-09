import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, CheckCircle2, XCircle, PlusCircle, MessageSquare, Store, ArrowRight, EyeOff } from 'lucide-react';
import api from '../../services/api';

const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await api.get('/owner/dashboard/stats');
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-28 bg-slate-200 animate-pulse rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-200 animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const { owner, totalProducts, availableProducts, unavailableProducts, recentlyAddedProducts } = stats || {};

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Store Manager
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {owner?.name || 'Owner'}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
            <span className="flex items-center gap-1.5"><Store className="w-4 h-4 text-emerald-400" /> {owner?.storeName}</span>
            <span className="flex items-center gap-1.5"><MessageSquare className="w-4 h-4 text-emerald-400" /> WhatsApp: {owner?.whatsappNumber}</span>
          </div>
        </div>

        <Link
          to="/dashboard/products/new"
          className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-2xl transition-all shadow-md shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Add New Product
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Total Products */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Products</span>
            <h3 className="text-3xl font-black text-slate-900">{totalProducts || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Available Products */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Available Items</span>
            <h3 className="text-3xl font-black text-emerald-600">{availableProducts || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Unavailable Products */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Unavailable Items</span>
            <h3 className="text-3xl font-black text-rose-600">{unavailableProducts || 0}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recently Added Products Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recently Added Products</h2>
            <p className="text-slate-500 text-xs mt-0.5">Quick overview of your latest store inventory</p>
          </div>
          <Link
            to="/dashboard/products"
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
          >
            Manage All Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentlyAddedProducts && recentlyAddedProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-[11px] font-bold uppercase tracking-wider">
                  <th className="pb-3 px-2">Product</th>
                  <th className="pb-3 px-2">Category</th>
                  <th className="pb-3 px-2">Price Status</th>
                  <th className="pb-3 px-2">Stock</th>
                  <th className="pb-3 px-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-800">
                {recentlyAddedProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-2 flex items-center gap-3">
                      <img
                        src={p.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100&auto=format&fit=crop&q=80'}
                        alt={p.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 border"
                      />
                      <span className="font-semibold text-slate-900 truncate max-w-xs">{p.name}</span>
                    </td>
                    <td className="py-3 px-2 text-xs text-slate-600">
                      {p.category?.name || 'General'}
                    </td>
                    <td className="py-3 px-2 text-xs">
                      {p.showPrice && p.price !== null ? (
                        <span className="font-bold text-slate-900">${Number(p.price).toFixed(2)}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-semibold text-[11px]">
                          <EyeOff className="w-3 h-3" /> Price Hidden
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2 text-xs">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        p.availability ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.availability ? 'Available' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <Link
                        to={`/dashboard/products/edit/${p.id}`}
                        className="text-xs font-semibold text-slate-700 hover:text-emerald-600"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-slate-500 text-sm">No products added yet.</p>
            <Link
              to="/dashboard/products/new"
              className="inline-block mt-3 px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl shadow"
            >
              Add Your First Product
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};

export default DashboardOverview;
