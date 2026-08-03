import React from 'react';
import { X, Star, Clock, MapPin, Plus, ShoppingBag } from 'lucide-react';
import { Merchant, MenuItem } from '../types';

interface MerchantDetailModalProps {
  merchant: Merchant | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, merchant: Merchant) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const MerchantDetailModal: React.FC<MerchantDetailModalProps> = ({
  merchant,
  onClose,
  onAddToCart,
  cartCount,
  onOpenCart,
}) => {
  if (!merchant) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex justify-center items-end sm:items-center p-0 sm:p-4 animate-fade-in">
      <div className="bg-white border-4 border-black w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden shadow-[8px_8px_0px_0px_#00FF00]">
        {/* Header bar */}
        <div className="bg-black text-white px-4 py-2.5 flex justify-between items-center border-b-2 border-black">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FF00]">
            // VENDOR MENU // {merchant.category.toUpperCase()}
          </span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#00FF00] hover:text-black transition-colors border border-transparent hover:border-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero image and title */}
        <div className="relative h-48 border-b-4 border-black overflow-hidden bg-black">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${merchant.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-end">
            <div>
              <span className="bg-[#00FF00] text-black border-2 border-black text-[10px] font-mono font-black uppercase px-2 py-0.5 inline-block mb-1">
                {merchant.cuisine}
              </span>
              <h2 className="text-3xl font-black uppercase tracking-tight text-white leading-none">
                {merchant.name}
              </h2>
            </div>
            <div className="bg-white text-black border-2 border-black px-3 py-1 flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#00FF00]">
              <Star className="w-4 h-4 text-black fill-[#00FF00]" />
              <span className="text-sm font-mono font-black">{merchant.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Merchant Info Bar */}
        <div className="bg-[#f4f4f2] px-4 py-3 border-b-4 border-black flex justify-between items-center text-xs font-mono font-bold text-black">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-black" />
              {merchant.deliveryTime}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-black" />
              {merchant.distance}
            </span>
          </div>
          <div className="text-[#00FF00] bg-black px-2.5 py-1 border border-black uppercase">
            DELIVERY: S$ {merchant.deliveryFee.toFixed(2)}
          </div>
        </div>

        {/* Menu Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-2">
            <h3 className="text-xl font-black uppercase tracking-tight text-black">
              SELECT MENU ITEMS
            </h3>
            <span className="text-xs font-mono uppercase font-bold text-black/60">
              {merchant.menu.length} ITEMS AVAILABLE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {merchant.menu.map((item) => (
              <div
                key={item.id}
                className="bg-white border-4 border-black p-4 flex gap-4 items-center justify-between shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-black uppercase tracking-tight text-black">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="bg-black text-[#00FF00] text-[10px] font-mono font-black uppercase px-2 py-0.5">
                        POPULAR
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono font-bold text-black/70 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-3 font-mono font-black text-sm text-black bg-[#f4f4f2] px-2.5 py-1 border-2 border-black inline-block">
                    S$ {item.price.toFixed(2)}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div
                    className="w-20 h-20 border-2 border-black bg-cover bg-center"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <button
                    onClick={() => onAddToCart(item, merchant)}
                    className="w-full bg-[#00FF00] text-black border-2 border-black py-1.5 px-3 text-xs font-black uppercase tracking-widest hover:bg-black hover:text-[#00FF00] transition-colors flex items-center justify-center gap-1 shadow-[2px_2px_0px_0px_#000]"
                  >
                    <Plus className="w-4 h-4" />
                    ADD
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with checkout link if cart has items */}
        {cartCount > 0 && (
          <div className="bg-black p-4 border-t-4 border-black flex justify-between items-center">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-[#00FF00] text-black font-black flex items-center justify-center border-2 border-black">
                {cartCount}
              </div>
              <span className="text-sm font-mono font-bold uppercase tracking-wider text-white">
                ITEMS IN CURRENT ORDER
              </span>
            </div>
            <button
              onClick={onOpenCart}
              className="bg-[#00FF00] text-black border-2 border-black px-6 py-2.5 text-xs font-black uppercase tracking-widest hover:bg-white transition-colors flex items-center gap-2 shadow-[4px_4px_0px_0px_#fff]"
            >
              <ShoppingBag className="w-4 h-4" />
              VIEW ORDER & CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
