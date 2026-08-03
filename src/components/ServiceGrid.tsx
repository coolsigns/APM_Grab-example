import React from 'react';
import {
  Utensils,
  ShoppingBag,
  Car,
  Truck,
  ShieldCheck,
  Gift,
  Award,
  LayoutGrid,
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceGridProps {
  services: ServiceItem[];
  onSelectService: (serviceId: string) => void;
}

export const ServiceGrid: React.FC<ServiceGridProps> = ({
  services,
  onSelectService,
}) => {
  const getServiceIcon = (iconName: string) => {
    const props = { className: 'w-7 h-7 text-black group-hover:text-black transition-colors' };
    switch (iconName) {
      case 'Utensils':
        return <Utensils {...props} />;
      case 'ShoppingBag':
        return <ShoppingBag {...props} />;
      case 'Car':
        return <Car {...props} />;
      case 'Truck':
        return <Truck {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'Gift':
        return <Gift {...props} />;
      case 'Award':
        return <Award {...props} />;
      case 'LayoutGrid':
        return <LayoutGrid {...props} />;
      default:
        return <Utensils {...props} />;
    }
  };

  return (
    <section className="grid grid-cols-4 gap-y-6 gap-x-3">
      {services.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelectService(item.id)}
          className="flex flex-col items-center gap-2 group active:translate-x-[1px] active:translate-y-[1px] transition-transform"
        >
          <div
            className="w-14 h-14 rounded-none border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000] transition-all group-hover:bg-[#00FF00] group-hover:shadow-[4px_4px_0px_0px_#000]"
            style={{ backgroundColor: item.bgHex }}
          >
            {getServiceIcon(item.iconName)}
          </div>
          <span className="text-[11px] font-black uppercase tracking-wider text-black text-center leading-tight group-hover:underline">
            {item.title}
          </span>
        </button>
      ))}
    </section>
  );
};

