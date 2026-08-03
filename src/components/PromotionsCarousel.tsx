import React from 'react';
import { Promotion } from '../types';

interface PromotionsCarouselProps {
  promotions: Promotion[];
  onSelectPromotion: (promo: Promotion) => void;
  onSeeAll: () => void;
}

export const PromotionsCarousel: React.FC<PromotionsCarouselProps> = ({
  promotions,
  onSelectPromotion,
  onSeeAll,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex justify-between items-end border-b-2 border-black pb-2">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            // SPECIAL OFFERS
          </span>
          <h2 className="text-2xl font-black uppercase tracking-tight text-black">
            PROMOTIONS FOR YOU
          </h2>
        </div>
        <button
          onClick={onSeeAll}
          className="text-black bg-[#00FF00] border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-widest hover:bg-black hover:text-[#00FF00] transition-colors shadow-[2px_2px_0px_0px_#000]"
        >
          See All
        </button>
      </div>

      <div className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-3">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            onClick={() => onSelectPromotion(promo)}
            className="min-w-[85%] sm:min-w-[420px] snap-start cursor-pointer group active:translate-x-[1px] active:translate-y-[1px] transition-transform"
          >
            <div className="relative h-44 rounded-none border-4 border-black overflow-hidden bg-black shadow-[6px_6px_0px_0px_#000] group-hover:shadow-[4px_4px_0px_0px_#000] transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${promo.image}')` }}
                aria-label={promo.title}
              />
              <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
                <span className="bg-[#00FF00] text-black border-2 border-black text-[10px] px-2 py-0.5 rounded-none font-mono font-black mb-2 inline-block uppercase tracking-widest shadow-[2px_2px_0px_0px_#000]">
                  {promo.badge}
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight leading-tight text-white">
                  {promo.title}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-[#00FF00] mt-0.5">
                  {promo.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

