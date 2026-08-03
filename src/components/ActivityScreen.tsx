import React from 'react';
import { ArrowLeft, Clock, CheckCircle2, Package, Truck, Utensils, ShoppingBag } from 'lucide-react';
import { OrderActivity } from '../types';

interface ActivityScreenProps {
  activities: OrderActivity[];
  onBack: () => void;
}

export const ActivityScreen: React.FC<ActivityScreenProps> = ({
  activities,
  onBack,
}) => {
  const getServiceBadge = (service: string) => {
    switch (service) {
      case 'Food':
        return (
          <span className="bg-[#00FF00] text-black border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1">
            <Utensils className="w-3 h-3" />
            FOOD
          </span>
        );
      case 'Mart':
        return (
          <span className="bg-black text-[#00FF00] border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1">
            <ShoppingBag className="w-3 h-3 text-[#00FF00]" />
            MART
          </span>
        );
      case 'Transport':
        return (
          <span className="bg-[#f4f4f2] text-black border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1">
            <Truck className="w-3 h-3" />
            TRANSPORT
          </span>
        );
      default:
        return (
          <span className="bg-white text-black border-2 border-black px-2 py-0.5 text-[10px] font-mono font-black uppercase tracking-wider">
            {service}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Title Header */}
      <div className="border-b-4 border-black pb-4 flex justify-between items-center">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            // ACTIVITY & ORDER ARCHIVE
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-black">
            RECENT ACTIVITY
          </h1>
        </div>
        <button
          onClick={onBack}
          className="bg-black text-[#00FF00] border-2 border-black px-3 py-1.5 text-xs font-black uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]"
        >
          <ArrowLeft className="w-4 h-4" />
          HOME
        </button>
      </div>

      {/* Activities Grid */}
      <div className="space-y-4">
        {activities.map((act) => (
          <div
            key={act.id}
            className="bg-white border-4 border-black p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center shadow-[6px_6px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <div className="flex gap-4 items-center">
              {act.image ? (
                <div
                  className="w-16 h-16 border-2 border-black bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url('${act.image}')` }}
                />
              ) : (
                <div className="w-16 h-16 border-2 border-black bg-black text-[#00FF00] flex items-center justify-center shrink-0">
                  <Package className="w-6 h-6" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getServiceBadge(act.service)}
                  <span className="text-[10px] font-mono font-bold uppercase text-black/60">
                    ID: #{act.id}
                  </span>
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight text-black">
                  {act.title}
                </h3>
                <p className="text-xs font-mono font-bold text-black/75 mt-0.5">
                  {act.subtitle}
                </p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-black/60 mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{act.time}</span>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col justify-between sm:items-end w-full sm:w-auto border-t-2 sm:border-t-0 border-black/10 pt-2 sm:pt-0">
              <span className="text-base font-black uppercase tracking-tight text-black bg-[#f4f4f2] px-2.5 py-1 border-2 border-black">
                S$ {act.amount.toFixed(2)}
              </span>
              <div className="flex items-center gap-1 text-xs font-mono font-bold uppercase text-black mt-1">
                <CheckCircle2 className="w-4 h-4 text-[#00FF00] fill-black" />
                <span>{act.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
