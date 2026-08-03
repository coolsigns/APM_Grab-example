import React from 'react';
import { Home, Receipt, Wallet, MessageSquare, User } from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavProps {
  activeScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  onSelectScreen,
}) => {
  const navItems: { id: ScreenType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'HOME', icon: <Home className="w-5 h-5" /> },
    { id: 'activity', label: 'ACTIVITY', icon: <Receipt className="w-5 h-5" /> },
    { id: 'payment', label: 'PAYMENT', icon: <Wallet className="w-5 h-5" /> },
    { id: 'messages', label: 'MESSAGES', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'account', label: 'ACCOUNT', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 pb-safe px-2 bg-white border-t-4 border-black shadow-[0px_-4px_0px_0px_#000]">
      {navItems.map((item) => {
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectScreen(item.id)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-none transition-all active:scale-95 ${
              isActive
                ? 'bg-black text-[#00FF00] border-2 border-black -translate-y-1 shadow-[2px_2px_0px_0px_#00FF00]'
                : 'text-black hover:bg-[#f4f4f2]'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className={isActive ? 'text-[#00FF00]' : 'text-black'}>
              {item.icon}
            </div>
            <span className="text-[10px] font-mono font-black uppercase tracking-widest mt-1">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
