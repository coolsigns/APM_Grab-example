import React from 'react';
import { Wallet, Star, PlusCircle, QrCode, ArrowUpRight, History } from 'lucide-react';

interface WalletCardProps {
  balance: number;
  points: number;
  onTopUp: () => void;
  onPay: () => void;
  onTransfer: () => void;
  onHistory: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  balance,
  points,
  onTopUp,
  onPay,
  onTransfer,
  onHistory,
}) => {
  return (
    <div className="bg-white border-4 border-black rounded-none shadow-[6px_6px_0px_0px_#000] overflow-hidden">
      {/* Top accent bar */}
      <div className="bg-black px-4 py-1.5 flex justify-between items-center text-white border-b-2 border-black">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00FF00]">
          // WALLET & LOYALTY ENGINE
        </span>
        <span className="text-[10px] font-mono tracking-widest uppercase">
          SECURE_PAY_V2
        </span>
      </div>

      <div className="flex p-4 items-center justify-between bg-white">
        <div className="flex gap-4 items-center">
          {/* GrabPay */}
          <div className="flex flex-col cursor-pointer hover:bg-[#00FF00] p-1 -m-1 transition-colors group" onClick={onHistory}>
            <div className="flex items-center gap-1.5">
              <Wallet className="w-[18px] h-[18px] text-black" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-black/70 group-hover:text-black">
                GrabPay
              </span>
            </div>
            <span className="text-xl font-black uppercase tracking-tight text-black">
              S$ {balance.toFixed(2)}
            </span>
          </div>

          <div className="w-0.5 h-10 bg-black" />

          {/* Points */}
          <div className="flex flex-col cursor-pointer hover:bg-[#00FF00] p-1 -m-1 transition-colors group" onClick={onHistory}>
            <div className="flex items-center gap-1.5">
              <Star className="w-[18px] h-[18px] text-black fill-[#00FF00]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-black/70 group-hover:text-black">
                Points
              </span>
            </div>
            <span className="text-xl font-black uppercase tracking-tight text-black">
              {points.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Top Up button matching HTML with brutalist neon green style */}
        <button
          onClick={onTopUp}
          className="bg-[#00FF00] text-black border-2 border-black px-4 py-2 rounded-none text-xs font-black uppercase tracking-wider hover:bg-black hover:text-[#00FF00] transition-colors flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
        >
          <PlusCircle className="w-[18px] h-[18px]" />
          Top Up
        </button>
      </div>

      {/* Quick action bar */}
      <div className="bg-[#f4f4f2] flex justify-around py-3 border-t-4 border-black">
        <button
          onClick={onPay}
          className="flex flex-col items-center gap-1 group py-1 px-4 hover:bg-black hover:text-white transition-colors"
        >
          <QrCode className="w-5 h-5 text-black group-hover:text-[#00FF00] transition-colors" />
          <span className="text-xs font-black uppercase tracking-widest text-black group-hover:text-white">Pay</span>
        </button>

        <button
          onClick={onTransfer}
          className="flex flex-col items-center gap-1 group py-1 px-4 hover:bg-black hover:text-white transition-colors"
        >
          <ArrowUpRight className="w-5 h-5 text-black group-hover:text-[#00FF00] transition-colors" />
          <span className="text-xs font-black uppercase tracking-widest text-black group-hover:text-white">Transfer</span>
        </button>

        <button
          onClick={onHistory}
          className="flex flex-col items-center gap-1 group py-1 px-4 hover:bg-black hover:text-white transition-colors"
        >
          <History className="w-5 h-5 text-black group-hover:text-[#00FF00] transition-colors" />
          <span className="text-xs font-black uppercase tracking-widest text-black group-hover:text-white">History</span>
        </button>
      </div>
    </div>
  );
};

