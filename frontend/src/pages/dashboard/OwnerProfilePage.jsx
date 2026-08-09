import React, { useState, useEffect } from 'react';
import { Save, User, Store, Phone, MessageSquare, Image, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const OwnerProfilePage = () => {
  const { owner, updateOwner } = useAuth();

  const [name, setName] = useState(owner?.name || '');
  const [storeName, setStoreName] = useState(owner?.storeName || '');
  const [phoneNumber, setPhoneNumber] = useState(owner?.phoneNumber || '');
  const [whatsappNumber, setWhatsappNumber] = useState(owner?.whatsappNumber || '');
  const [profileImage, setProfileImage] = useState(owner?.profileImage || '');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (owner) {
      setName(owner.name || '');
      setStoreName(owner.storeName || '');
      setPhoneNumber(owner.phoneNumber || '');
      setWhatsappNumber(owner.whatsappNumber || '');
      setProfileImage(owner.profileImage || '');
    }
  }, [owner]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSaving(true);

    try {
      const payload = {
        name: name.trim(),
        storeName: storeName.trim(),
        phoneNumber: phoneNumber.trim(),
        whatsappNumber: whatsappNumber.trim(),
        profileImage: profileImage.trim(),
      };

      const res = await api.put('/owner/profile', payload);
      if (res.success && res.data) {
        updateOwner(res.data);
        setSuccessMsg('Store profile updated successfully!');
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Owner Profile Settings</h1>
        <p className="text-slate-500 text-xs mt-0.5">Manage your store identity, phone number, and WhatsApp contact link</p>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600" /> {error}
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
        
        {/* Profile Image Preview & URL */}
        <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
          <img
            src={profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'}
            alt="Profile Avatar"
            className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-200 shadow-sm"
          />
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Profile Avatar Image URL</label>
            <div className="relative">
              <input
                type="url"
                placeholder="https://..."
                value={profileImage}
                onChange={(e) => setProfileImage(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
              <Image className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </div>
          </div>
        </div>

        {/* Owner Name & Store Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Owner Full Name *</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                required
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Store Brand Name *</label>
            <div className="relative">
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                required
              />
              <Store className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
          </div>
        </div>

        {/* Login Phone & WhatsApp Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Login Phone Number *</label>
            <div className="relative">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                required
              />
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
            <p className="text-[11px] text-slate-400">Used for OTP sign in. Must be unique.</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Inquiry WhatsApp Number *</label>
            <div className="relative">
              <input
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                required
              />
              <MessageSquare className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
            </div>
            <p className="text-[11px] text-slate-400">Customers will be directed to this WhatsApp number when clicking Buy / Enquire.</p>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Updating Profile...' : 'Save Profile Changes'}
          </button>
        </div>

      </form>

    </div>
  );
};

export default OwnerProfilePage;
