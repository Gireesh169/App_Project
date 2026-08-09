import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, MessageSquare, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import ImageGallery from '../components/ImageGallery';
import WhatsAppButton from '../components/WhatsAppButton';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/public/products/${id}`);
        if (res.success && res.data) {
          setProduct(res.data);
        } else {
          setError('Product not found.');
        }
      } catch (err) {
        console.error('Failed to fetch product details:', err);
        setError(err.message || 'Product not found.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">{error || 'Product Not Found'}</h2>
        <p className="text-slate-500 text-sm">The product you are looking for might have been removed or is unavailable.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-semibold text-sm rounded-xl shadow"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Catalog
        </Link>
      </div>
    );
  }

  const {
    name,
    description,
    price,
    showPrice,
    availability,
    category,
    owner,
    images
  } = product;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link to="/" className="hover:text-slate-900">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-slate-900">Products</Link>
        <span>/</span>
        <span className="text-slate-900 truncate max-w-xs">{name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm">
        
        {/* Left Column: Image Gallery (6 cols) */}
        <div className="lg:col-span-6">
          <ImageGallery images={images} productName={name} />
        </div>

        {/* Right Column: Product Info & Owner Details (6 cols) */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Category & Stock Status */}
            <div className="flex items-center justify-between">
              {category && (
                <Link
                  to={`/products?categoryId=${category.id}`}
                  className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full hover:bg-slate-200"
                >
                  {category.name}
                </Link>
              )}

              <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                availability ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {availability ? '● In Stock' : '● Out of Stock'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {name}
            </h1>

            {/* Price Box */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold text-slate-400 block mb-0.5">Price</span>
                {showPrice && price !== undefined && price !== null ? (
                  <span className="text-2xl font-extrabold text-slate-900">${Number(price).toFixed(2)}</span>
                ) : (
                  <div className="flex items-center gap-1.5 text-amber-800">
                    <EyeOff className="w-5 h-5 text-amber-600" />
                    <span className="text-lg font-bold">Contact Seller for Pricing</span>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Action Button */}
              <WhatsAppButton
                whatsappNumber={owner?.whatsappNumber}
                productName={name}
                productId={id}
                storeName={owner?.storeName}
                showPrice={showPrice}
                price={price}
                className="px-5 py-3 text-sm"
              />
            </div>

            {/* Description */}
            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Product Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {description || 'No detailed description provided by seller.'}
              </p>
            </div>
          </div>

          {/* Store Owner Identity Card */}
          <div className="border-t border-slate-100 pt-6 mt-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Merchant Information</h3>
            <div className="p-4 bg-slate-900 text-white rounded-2xl flex items-center justify-between gap-4 shadow-md">
              <div className="flex items-center gap-3.5">
                <img
                  src={owner?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                  alt={owner?.storeName}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h4 className="font-bold text-base text-white flex items-center gap-1.5">
                    {owner?.storeName}
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" title="Verified Owner" />
                  </h4>
                  <p className="text-xs text-slate-400">Store Owner: {owner?.name}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] text-slate-400 block font-medium">WhatsApp Number</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {owner?.whatsappNumber}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Mobile Sticky Bottom Floating Action Bar */}
      <div className="fixed bottom-12 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3.5 lg:hidden shadow-xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 block leading-none">Price</span>
          {showPrice && price !== undefined && price !== null ? (
            <span className="text-base font-extrabold text-slate-900">${Number(price).toFixed(2)}</span>
          ) : (
            <span className="text-xs font-bold text-amber-700">Contact Seller</span>
          )}
        </div>
        <WhatsAppButton
          whatsappNumber={owner?.whatsappNumber}
          productName={name}
          productId={id}
          storeName={owner?.storeName}
          showPrice={showPrice}
          price={price}
          className="flex-1 py-2.5 text-xs font-bold"
        />
      </div>

    </div>
  );
};

export default ProductDetailPage;
