import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit, Trash2, Eye, EyeOff, CheckCircle2, XCircle, Search, PackageSearch } from 'lucide-react';
import api from '../../services/api';

const ManageProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/owner/products');
      if (res.success && res.data) {
        setProducts(res.data);
      }
    } catch (err) {
      console.error('Failed to load owner products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDeleteProduct = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await api.delete(`/owner/products/${deleteId}`);
      if (res.success) {
        setProducts(products.filter((p) => p.id !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      alert(err.message || 'Failed to delete product.');
    } finally {
      setDeleting(false);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.category?.name && p.category.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">My Store Products</h1>
          <p className="text-slate-500 text-xs mt-1">Manage your catalog, edit pricing visibility, and update inventory</p>
        </div>

        <Link
          to="/dashboard/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-md shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter your products by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm bg-transparent focus:outline-none placeholder-slate-400 font-medium"
        />
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-medium">Loading inventory...</div>
        ) : filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Product</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Price</th>
                  <th className="py-4 px-4">Price Visibility</th>
                  <th className="py-4 px-4">Stock Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-800">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Item */}
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img
                        src={p.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100&auto=format&fit=crop&q=80'}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover border bg-slate-100 shrink-0"
                      />
                      <div>
                        <Link to={`/products/${p.id}`} className="font-bold text-slate-900 hover:text-emerald-600 block line-clamp-1">
                          {p.name}
                        </Link>
                        <span className="text-xs text-slate-400 font-normal">Ref ID: #{p.id}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4 text-xs font-semibold text-slate-600">
                      {p.category?.name || 'General'}
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 font-bold text-slate-900 text-sm">
                      {p.price !== null && p.price !== undefined ? `$${Number(p.price).toFixed(2)}` : 'Not Set'}
                    </td>

                    {/* Price Visibility */}
                    <td className="py-4 px-4 text-xs">
                      {p.showPrice ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-semibold">
                          <Eye className="w-3.5 h-3.5 text-emerald-600" /> Publicly Visible
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full font-semibold">
                          <EyeOff className="w-3.5 h-3.5 text-amber-600" /> Hidden (Contact Seller)
                        </span>
                      )}
                    </td>

                    {/* Availability */}
                    <td className="py-4 px-4 text-xs">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold ${
                        p.availability ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.availability ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {p.availability ? 'In Stock' : 'Unavailable'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right space-x-2">
                      <Link
                        to={`/dashboard/products/edit/${p.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </Link>

                      <button
                        onClick={() => setDeleteId(p.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center space-y-3">
            <PackageSearch className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-slate-600 font-semibold text-sm">No products found matching your filter.</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">Delete Product?</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Are you sure you want to delete this product? This will permanently delete the item and remove any associated images from Cloudinary.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteProduct}
                disabled={deleting}
                className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-xl shadow"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageProductsPage;
