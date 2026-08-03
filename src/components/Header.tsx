import React, { useState } from 'react';
import { MapPin, ChevronDown, Bell, Search, X } from 'lucide-react';
import { LocationItem } from '../types';

interface HeaderProps {
  currentLocation: LocationItem;
  onOpenAddressModal: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNotifications: () => void;
  unreadCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentLocation,
  onOpenAddressModal,
  searchQuery,
  onSearchChange,
  onOpenNotifications,
  unreadCount,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 bg-white border-b-4 border-black px-4 pt-4 pb-3 flex flex-col gap-3 transition-all duration-200 ${
      isSearchFocused ? 'shadow-[0px_4px_0px_0px_#000]' : ''
    }`}>
      {/* Location line & Notification bell */}
      <div className="flex justify-between items-center">
        <button
          onClick={onOpenAddressModal}
          className="flex items-center gap-2 text-black hover:bg-[#00FF00] px-2 py-1 -ml-2 rounded-none border-2 border-transparent hover:border-black transition-all text-left group"
          aria-label="Change delivery location"
        >
          <div className="w-7 h-7 bg-black text-[#00FF00] flex items-center justify-center font-black">
            <MapPin className="w-4 h-4 text-[#00FF00]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/70">
              Deliver to // REGION
            </span>
            <span className="text-sm font-black uppercase tracking-tight text-black flex items-center gap-1">
              {currentLocation.name}
              <ChevronDown className="w-4 h-4 text-black group-hover:translate-y-0.5 transition-transform" />
            </span>
          </div>
        </button>

        <div className="flex gap-3 items-center">
          <div className="hidden sm:block text-[10px] font-mono font-bold bg-black text-[#00FF00] px-2.5 py-1 uppercase tracking-tighter">
            ID: GRAB-882
          </div>
          <button
            onClick={onOpenNotifications}
            className="relative p-2 bg-white border-2 border-black hover:bg-[#00FF00] text-black transition-colors shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#00FF00] border-2 border-black rounded-none flex items-center justify-center text-[9px] font-black" />
            )}
          </button>
        </div>
      </div>

      {/* Search Bar matching HTML exactly with high contrast */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-black font-bold" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          placeholder="FOOD, GROCERIES, OR MORE..."
          className="w-full bg-[#f4f4f2] border-2 border-black rounded-none py-2.5 pl-10 pr-10 text-xs font-bold uppercase tracking-wider text-black placeholder-black/50 focus:outline-none focus:bg-white focus:ring-0 focus:shadow-[3px_3px_0px_0px_#000] transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute inset-y-0 right-3 flex items-center text-black hover:text-[#00FF00] bg-black/5 hover:bg-black p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
};

