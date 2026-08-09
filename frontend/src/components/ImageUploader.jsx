import React, { useState } from 'react';
import { UploadCloud, X, Loader2, ImagePlus } from 'lucide-react';
import api from '../services/api';

const ImageUploader = ({ imageUrls = [], onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    setError('');

    try {
      const newUrls = [...imageUrls];
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);

        const res = await api.post('/owner/images/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (res.success && res.data?.imageUrl) {
          newUrls.push(res.data.imageUrl);
        }
      }
      onChange(newUrls);
    } catch (err) {
      console.error('Image upload failed:', err);
      setError(err.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    const updated = imageUrls.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Product Images (Cloudinary Hosted)
      </label>

      {/* Upload Drop Area */}
      <div className="border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/50 hover:bg-emerald-50/30 rounded-2xl p-6 text-center transition-colors relative">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileUpload}
          disabled={uploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
        
        <div className="flex flex-col items-center justify-center space-y-2">
          {uploading ? (
            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <UploadCloud className="w-6 h-6" />
            </div>
          )}
          
          <p className="text-sm font-semibold text-slate-800">
            {uploading ? 'Uploading to Cloudinary...' : 'Click or drag images to upload'}
          </p>
          <p className="text-xs text-slate-500">
            Supports PNG, JPG, WEBP up to 10MB. Images are securely hosted via Cloudinary.
          </p>
        </div>
      </div>

      {error && (
        <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-lg">
          {error}
        </p>
      )}

      {/* Preview list */}
      {imageUrls.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-2">
          {imageUrls.map((url, idx) => (
            <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img src={url} alt={`Upload preview ${idx + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-1.5 right-1.5 p-1 bg-slate-900/80 hover:bg-rose-600 text-white rounded-full transition-colors"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              {idx === 0 && (
                <span className="absolute bottom-1.5 left-1.5 bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  Main
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
