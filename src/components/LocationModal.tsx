import React from 'react';
import { X, MapPin, Check } from 'lucide-react';
import { LocationItem } from '../types';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  locations: LocationItem[];
  currentLocation: LocationItem;
  onSelectLocation: (loc: LocationItem) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  locations,
  currentLocation,
  onSelectLocation,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex justify-center items-center p-4 animate-fade-in">
      <div className="bg-white border-4 border-black w-full max-w-md shadow-[8px_8px_0px_0px_#00FF00] overflow-hidden">
        {/* Header bar */}
        <div className="bg-black text-white px-4 py-3 flex justify-between items-center border-b-2 border-black">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FF00]">
            // LOCATION ROUTING // SELECT ADDRESS
          </span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#00FF00] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="border-b-2 border-black pb-2">
            <h3 className="text-xl font-black uppercase tracking-tight text-black">
              DELIVER TO REGION
            </h3>
            <p className="text-xs font-mono font-bold text-black/60 uppercase">
              CHOOSE DEFAULT ACTIVE DELIVERY NODE
            </p>
          </div>

          <div className="space-y-3">
            {locations.map((loc) => {
              const isSelected = loc.id === currentLocation.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => {
                    onSelectLocation(loc);
                    onClose();
                  }}
                  className={`w-full text-left p-4 border-4 border-black flex items-start justify-between transition-all ${
                    isSelected
                      ? 'bg-[#00FF00] text-black shadow-[4px_4px_0px_0px_#000]'
                      : 'bg-white hover:bg-[#f4f4f2] shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black shrink-0">
                      <MapPin className="w-4 h-4 text-[#00FF00]" />
                    </div>
                    <div>
                      <div className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                        {loc.name}
                        {loc.isDefault && (
                          <span className="text-[10px] font-mono bg-black text-[#00FF00] px-1.5 py-0.5 uppercase">
                            DEFAULT
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono font-bold text-black/80 mt-1">
                        {loc.address}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
