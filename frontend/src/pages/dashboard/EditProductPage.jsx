import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Eye, EyeOff } from 'lucide-react';
import api from '../../services/api';
import ImageUploader from '../../components/ImageUploader';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [showPrice, setShowPrice] = useState(true);
  const [availability, setAvailability] = useState(true);
  const [imageUrls, setImageUrls] = useState([]);
  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          api.get('/public/categories'),
          api.get(`/public/products/${id}`),
        ]);

        if (catRes.success) setCategories(catRes.data || []);
        
        if (prodRes.success && prodRes.data) {
          const p = prodRes.data;
          setName(p.name || '');
          setDescription(p.description || '');
          setCategoryId(p.category?.id ? String(p.category.id) : '');
          setPrice(p.price !== null && p.price !== undefined ? String(p.price) : '');
          setShowPrice(p.showPrice ?? true);
          setAvailability(p.availability ?? true);
          setImageUrls(p.images ? p.images.map((img) => img.imageUrl) : []);
        }
      } catch (err) {
        console.error('Failed to load product for editing:', err);
        setError(err.message || 'Product not found or inaccessible.');
      } finally {
        setLoading(false);
      }
    };

    if (id) loadData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const payload = {
        name: name.trim(),
        description: description.trim(),
        categoryId: Number(categoryId),
        price: price !== '' ? Number(price) : null,
        showPrice,
        availability,
        imageUrls,
      };

      const res = await api.put(`/owner/products/${id}`, payload);
      if (res.success) {
        navigate('/dashboard/products');
      }
    } catch (err) {
      console.error('Failed to update product:', err);
      setError(err.message || 'Failed to update product.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-500 font-medium">Loading product for editing...</div>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/dashboard/products" className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Edit Product (Ref ID: #{id})</h1>
          <p className="text-slate-500 text-xs mt-0.5">Update details, price visibility, and image gallery</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold rounded-2xl">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
        
        {/* Name & Category Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Category *</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-slate-900"
              required
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price & Price Visibility Controls */}
        <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Price ($ USD)</label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
              />
            </div>

            {/* Show Price Checkbox */}
            <div className="flex items-center gap-3 pt-4">
              <input
                type="checkbox"
                id="showPrice"
                checked={showPrice}
                onChange={(e) => setShowPrice(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
              />
              <label htmlFor="showPrice" className="text-xs font-semibold text-slate-800 cursor-pointer select-none">
                Display Price Publicly
              </label>
            </div>
          </div>

          {/* Visibility Notice Helper */}
          <div className="text-xs text-slate-500 flex items-center gap-2">
            {showPrice ? (
              <span className="text-emerald-700 flex items-center gap-1 font-medium">
                <Eye className="w-3.5 h-3.5" /> Price is public.
              </span>
            ) : (
              <span className="text-amber-800 flex items-center gap-1 font-medium">
                <EyeOff className="w-3.5 h-3.5" /> Price is hidden. Public page shows "Contact Seller".
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Description</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
          />
        </div>

        {/* Stock Availability Toggle */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="availability"
            checked={availability}
            onChange={(e) => setAvailability(e.target.checked)}
            className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
          />
          <label htmlFor="availability" className="text-xs font-semibold text-slate-800 cursor-pointer select-none">
            Product is Currently In Stock & Available
          </label>
        </div>

        {/* Cloudinary Image Uploader */}
        <ImageUploader imageUrls={imageUrls} onChange={setImageUrls} />

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
          <Link
            to="/dashboard/products"
            className="px-5 py-2.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Updating Product...' : 'Save Changes'}
          </button>
        </div>

      </form>

    </div>
  );
};

export default EditProductPage;
