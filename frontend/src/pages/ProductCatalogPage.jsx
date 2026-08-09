import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, PackageSearch, RefreshCw } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const ProductCatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Filter States
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [ownerId, setOwnerId] = useState(searchParams.get('ownerId') || '');
  const [availability, setAvailability] = useState(searchParams.get('availability') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'newest');
  const [sortOrder, setSortOrder] = useState(searchParams.get('sortOrder') || 'desc');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state from searchParams
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategoryId(searchParams.get('categoryId') || '');
    setOwnerId(searchParams.get('ownerId') || '');
    setAvailability(searchParams.get('availability') || '');
  }, [searchParams]);

  // Fetch Categories & Stores for Filter Dropdowns
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catRes, storeRes] = await Promise.all([
          api.get('/public/categories'),
          api.get('/public/stores'),
        ]);
        if (catRes.success) setCategories(catRes.data || []);
        if (storeRes.success) setStores(storeRes.data || []);
      } catch (err) {
        console.error('Failed to fetch catalog metadata:', err);
      }
    };
    fetchMetadata();
  }, []);

  // Fetch Products based on current filters
  useEffect(() => {
    const fetchCatalogProducts = async () => {
      try {
        setLoading(true);
        let queryStr = `/public/products?page=${page}&size=12&sortBy=${sortBy}&sortOrder=${sortOrder}`;
        if (search.trim()) queryStr += `&search=${encodeURIComponent(search.trim())}`;
        if (categoryId) queryStr += `&categoryId=${categoryId}`;
        if (ownerId) queryStr += `&ownerId=${ownerId}`;
        if (availability !== '') queryStr += `&availability=${availability}`;

        const res = await api.get(queryStr);
        if (res.success && res.data) {
          setProducts(res.data.content || []);
          setTotalPages(res.data.totalPages || 1);
          setTotalElements(res.data.totalElements || 0);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogProducts();
  }, [search, categoryId, ownerId, availability, sortBy, sortOrder, page]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setPage(0);
    const newParams = {};
    if (search.trim()) newParams.search = search.trim();
    if (categoryId) newParams.categoryId = categoryId;
    if (ownerId) newParams.ownerId = ownerId;
    if (availability !== '') newParams.availability = availability;
    if (sortBy !== 'newest') newParams.sortBy = sortBy;
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategoryId('');
    setOwnerId('');
    setAvailability('');
    setSortBy('newest');
    setSortOrder('desc');
    setPage(0);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Marketplace Product Catalog</h1>
          <p className="text-slate-500 text-sm mt-1">
            Showing <span className="font-semibold text-slate-800">{totalElements}</span> items across verified store owners
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sort By:</label>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(0);
            }}
            className="text-sm bg-white border border-slate-300 rounded-xl px-3 py-2 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="newest">Newest Additions</option>
            <option value="name">Product Name (A-Z)</option>
            <option value="price">Price (Low to High)</option>
          </select>
        </div>
      </div>

      {/* Main Grid + Filter Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl flex items-center justify-between border border-slate-200 active-tap"
          >
            <span className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-emerald-600" />
              {mobileFilterOpen ? 'Hide Filters' : 'Filter Products'}
            </span>
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Sidebar Filters */}
        <div className={`lg:col-span-1 space-y-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm h-fit ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-emerald-600" /> Filter Catalog
            </h3>
            <button
              onClick={handleResetFilters}
              type="button"
              className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 font-medium cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          <form onSubmit={handleFilterSubmit} className="space-y-5">
            {/* Search Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Keyword, title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Seller / Store Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Store Merchant</label>
              <select
                value={ownerId}
                onChange={(e) => setOwnerId(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Stores</option>
                {stores.map((s) => (
                  <option key={s.id} value={s.id}>{s.storeName}</option>
                ))}
              </select>
            </div>

            {/* Availability */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Stock Status</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Items</option>
                <option value="true">In Stock</option>
                <option value="false">Out of Stock</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl shadow transition-colors cursor-pointer"
            >
              Apply Filters
            </button>
          </form>
        </div>

        {/* Product Cards Grid */}
        <div className="lg:col-span-3 space-y-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-slate-200 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 pt-8">
                  <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 text-sm font-semibold border border-slate-300 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                  >
                    Previous
                  </button>
                  <span className="text-xs font-semibold text-slate-600 px-3">
                    Page {page + 1} of {totalPages}
                  </span>
                  <button
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 text-sm font-semibold border border-slate-300 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-4">
              <PackageSearch className="w-12 h-12 text-slate-400 mx-auto" />
              <div>
                <h3 className="font-bold text-slate-900 text-lg">No Products Found</h3>
                <p className="text-slate-500 text-sm mt-1">Try adjusting your search terms or filter criteria.</p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-emerald-600 text-white font-semibold text-sm rounded-xl shadow"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default ProductCatalogPage;
