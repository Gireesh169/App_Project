import React from 'react';
import { MessageSquare } from 'lucide-react';

const WhatsAppButton = ({ whatsappNumber, productName, productId, storeName, showPrice, price, className = '' }) => {
  const handleClick = (e) => {
    e.stopPropagation();
    
    // Default fallback to requested owner phone number: 9491490888
    let targetPhone = whatsappNumber || '9491490888';

    // Strip non-digits
    let cleanPhone = targetPhone.replace(/\D/g, '');

    // If 10 digits (e.g., 9491490888), prepend India country code 91 -> 919491490888
    if (cleanPhone.length === 10) {
      cleanPhone = `91${cleanPhone}`;
    }

    // Format pre-filled inquiry text
    let message = `Hi, I am interested in your product: *${productName}*`;
    if (productId) {
      message += ` (Ref ID: #${productId})`;
    }
    if (storeName) {
      message += ` listed under *${storeName}*`;
    }
    if (showPrice && price !== undefined && price !== null) {
      message += `. Listed Price: $${Number(price).toFixed(2)}`;
    } else {
      message += `. Please share price and details.`;
    }

    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-sm hover:shadow-md transition-all cursor-pointer ${className}`}
    >
      <MessageSquare className="w-4 h-4 fill-white stroke-none" />
      <span>{showPrice ? 'Buy on WhatsApp' : 'Enquire Now'}</span>
    </button>
  );
};

export default WhatsAppButton;
