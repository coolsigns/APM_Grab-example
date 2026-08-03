import React from 'react';
import { Star, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { Merchant } from '../types';

interface MerchantSectionProps {
  merchants: Merchant[];
  onSelectMerchant: (merchant: Merchant) => void;
  title?: string;
  subtitle?: string;
}

export const MerchantSection: React.FC<MerchantSectionProps> = ({
  merchants,
  onSelectMerchant,
  title = "POPULAR NEAR YOU",
  subtitle = "// VERIFIED FOOD & MART VENDORS",
}) => {
  return (
    <section className="space-y-4 pb-8">
      <div className="border-b-2 border-black pb-2 flex justify-between items-end">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            {subtitle}
          </span>
          <h2 className="text-2xl font-black uppercase tracking-tight text-black">
            {title}
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono font-black uppercase tracking-widest text-black">
          <span>SORT BY: RATING</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#00FF00] bg-black p-0.5" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {merchants.map((merchant) => (
          <div
            key={merchant.id}
            onClick={() => onSelectMerchant(merchant)}
            className="flex flex-col bg-white border-4 border-black rounded-none shadow-[6px_6px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer group"
          >
            {/* Merchant Image with rating badge */}
            <div className="aspect-[4/3] rounded-none overflow-hidden relative border-b-4 border-black bg-black">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${merchant.image}')` }}
                aria-label={merchant.name}
              />
              <div className="absolute top-2 right-2 bg-black text-white border-2 border-black px-2 py-1 flex items-center gap-1 shadow-[2px_2px_0px_0px_#00FF00]">
                <Star className="w-3.5 h-3.5 text-black fill-[#00FF00]" />
                <span className="text-xs font-mono font-black text-[#00FF00]">
                  {merchant.rating.toFixed(1)}
                </span>
              </div>
              {merchant.promoBadge && (
                <div className="absolute bottom-2 left-2 bg-[#00FF00] text-black border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider">
                  {merchant.promoBadge}
                </div>
              )}
            </div>

            {/* Merchant Details */}
            <div className="p-3 flex flex-col justify-between flex-1 gap-1 bg-white">
              <div>
                <h4 className="text-sm sm:text-base font-black uppercase tracking-tight text-black group-hover:underline leading-tight">
                  {merchant.name}
                </h4>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wide text-black/70 truncate mt-0.5">
                  {merchant.cuisine}
                </p>
              </div>

              <div className="pt-2 border-t border-black/10 flex items-center justify-between text-[11px] font-mono font-bold text-black">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-black" />
                  {merchant.deliveryTime}
                </span>
                <span className="flex items-center gap-1 bg-[#f4f4f2] px-1.5 py-0.5 border border-black">
                  <MapPin className="w-3 h-3 text-black" />
                  {merchant.distance}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
