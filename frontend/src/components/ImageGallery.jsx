import React, { useState } from 'react';

const ImageGallery = ({ images = [], productName = 'Product' }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&auto=format&fit=crop&q=80';
  const displayImages = images.length > 0 ? images : [{ id: 'default', imageUrl: defaultImage }];
  const [activeImage, setActiveImage] = useState(displayImages[0]?.imageUrl || defaultImage);

  return (
    <div className="space-y-4">
      {/* Main Feature Display */}
      <div className="aspect-4/3 w-full bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden relative shadow-sm">
        <img
          src={activeImage}
          alt={productName}
          className="w-full h-full object-cover object-center transition-all duration-300"
        />
      </div>

      {/* Thumbnail Selector */}
      {displayImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {displayImages.map((img, idx) => (
            <button
              key={img.id || idx}
              onClick={() => setActiveImage(img.imageUrl)}
              type="button"
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                activeImage === img.imageUrl
                  ? 'border-emerald-600 ring-2 ring-emerald-500/20 scale-105'
                  : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img.imageUrl}
                alt={`${productName} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
