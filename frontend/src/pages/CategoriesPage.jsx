import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import api from '../services/api';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await api.get('/public/categories');
        if (res.success) setCategories(res.data || []);
      } catch (err) {
        console.error('Failed to load categories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Categories</h1>
        <p className="text-slate-500 text-sm mt-1">Browse multi-vendor products curated by category</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-40 bg-slate-200 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?categoryId=${cat.id}`}
              className="p-6 bg-white rounded-3xl border border-slate-200/80 hover:border-emerald-500/50 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-slate-400 group-hover:text-emerald-600 flex items-center gap-1 transition-colors">
                  Browse Catalog <ArrowRight className="w-4 h-4" />
                </span>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-emerald-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">
                  {cat.description || 'Explore products in this category.'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
