import React from 'react';
import { Link } from 'react-router-dom';
import { Store, EyeOff, Tag, ShieldCheck } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';

const ProductCard = ({ product }) => {
  if (!product) return null;

  const {
    id,
    name,
    description,
    price,
    showPrice,
    availability,
    category,
    owner,
    images
  } = product;

  // Primary image fallback
  const primaryImage = (images && images.length > 0)
    ? images[0].imageUrl
    : 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
      
      {/* Product Image Container */}
      <Link to={`/products/${id}`} className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden block">
        <img
          src={primaryImage}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Pill */}
        {category && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm border border-slate-200/60 flex items-center gap-1">
            <Tag className="w-3 h-3 text-slate-500" />
            {category.name}
          </span>
        )}

        {/* Availability Badge */}
        {!availability && (
          <span className="absolute top-3 right-3 bg-rose-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            Out of Stock
          </span>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Seller / Store Header */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Store className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{owner?.storeName || 'Verified Merchant'}</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 ml-auto" title="Verified Owner" />
          </div>

          {/* Product Title */}
          <Link to={`/products/${id}`}>
            <h3 className="font-semibold text-slate-900 text-base line-clamp-1 group-hover:text-emerald-700 transition-colors">
              {name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
            {description || 'No description provided.'}
          </p>
        </div>

        {/* Footer: Price & WhatsApp Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          
          {/* Price Visibility Logic */}
          <div>
            {showPrice && price !== null && price !== undefined ? (
              <div>
                <span className="text-xs text-slate-400 block font-medium">Price</span>
                <span className="text-lg font-bold text-slate-900">
                  ${Number(price).toFixed(2)}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-lg">
                <EyeOff className="w-3.5 h-3.5" />
                <span className="text-xs font-semibold">Contact Seller</span>
              </div>
            )}
          </div>

          {/* WhatsApp Direct Action */}
          <WhatsAppButton
            whatsappNumber={owner?.whatsappNumber}
            productName={name}
            productId={id}
            storeName={owner?.storeName}
            showPrice={showPrice}
            price={price}
            className="text-xs py-2 px-3"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
