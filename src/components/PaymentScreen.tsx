import React from 'react';
import { ArrowLeft, Wallet, Star, PlusCircle, ArrowUpRight, QrCode, CreditCard, Shield } from 'lucide-react';
import { Transaction } from '../types';

interface PaymentScreenProps {
  balance: number;
  points: number;
  transactions: Transaction[];
  onBack: () => void;
  onTopUp: () => void;
}

export const PaymentScreen: React.FC<PaymentScreenProps> = ({
  balance,
  points,
  transactions,
  onBack,
  onTopUp,
}) => {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Title Header */}
      <div className="border-b-4 border-black pb-4 flex justify-between items-center">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            // FINTECH // WALLET & POINTS ENGINE
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-black">
            PAYMENT CENTER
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

      {/* Main Balance Banner */}
      <div className="bg-black text-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#00FF00] space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#00FF00] block mb-1">
              // ACTIVE GRABPAY WALLET BALANCE
            </span>
            <div className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
              S$ {balance.toFixed(2)}
            </div>
          </div>
          <div className="bg-white text-black border-2 border-black px-4 py-2 flex items-center gap-2 shadow-[4px_4px_0px_0px_#00FF00]">
            <Star className="w-5 h-5 text-black fill-[#00FF00]" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono uppercase font-bold text-black/70">
                POINTS
              </span>
              <span className="text-lg font-black leading-none">
                {points.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons inside payment screen */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-white/20">
          <button
            onClick={onTopUp}
            className="bg-[#00FF00] text-black border-2 border-black py-3 px-4 font-black text-xs uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#fff]"
          >
            <PlusCircle className="w-4 h-4" />
            TOP UP
          </button>
          <button
            onClick={() => alert("Scan QR Code to Pay")}
            className="bg-white text-black border-2 border-black py-3 px-4 font-black text-xs uppercase tracking-widest hover:bg-[#00FF00] transition-colors flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#fff]"
          >
            <QrCode className="w-4 h-4" />
            PAY QR
          </button>
          <button
            onClick={() => alert("Transfer funds to contact")}
            className="bg-white text-black border-2 border-black py-3 px-4 font-black text-xs uppercase tracking-widest hover:bg-[#00FF00] transition-colors flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#fff]"
          >
            <ArrowUpRight className="w-4 h-4" />
            TRANSFER
          </button>
        </div>
      </div>

      {/* Linked Cards / Security */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border-4 border-black p-4 flex items-center justify-between shadow-[4px_4px_0px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-tight text-black">
                DBS VISA •••• 4821
              </h4>
              <span className="text-[11px] font-mono font-bold uppercase text-black/60">
                DEFAULT FUNDING SOURCE
              </span>
            </div>
          </div>
          <span className="bg-[#00FF00] text-black border border-black px-2 py-0.5 text-[10px] font-mono font-black">
            ACTIVE
          </span>
        </div>

        <div className="bg-white border-4 border-black p-4 flex items-center justify-between shadow-[4px_4px_0px_0px_#000]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center border-2 border-black">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-tight text-black">
                BIOMETRIC SECURE PAY
              </h4>
              <span className="text-[11px] font-mono font-bold uppercase text-black/60">
                256-BIT GRABPAY ENCRYPTION
              </span>
            </div>
          </div>
          <span className="bg-black text-[#00FF00] border border-black px-2 py-0.5 text-[10px] font-mono font-black">
            ENABLED
          </span>
        </div>
      </div>

      {/* Transactions History */}
      <div className="space-y-4">
        <div className="border-b-2 border-black pb-2">
          <h2 className="text-xl font-black uppercase tracking-tight text-black">
            TRANSACTION LOGS
          </h2>
          <span className="text-xs font-mono font-bold uppercase text-black/60">
            RECENT GRABPAY & WALLET MOVEMENTS
          </span>
        </div>

        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-white border-4 border-black p-4 flex justify-between items-center shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] transition-all"
            >
              <div className="flex gap-3 items-center">
                <div
                  className={`w-10 h-10 border-2 border-black flex items-center justify-center font-black ${
                    tx.type === 'credit'
                      ? 'bg-[#00FF00] text-black'
                      : 'bg-black text-white'
                  }`}
                >
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black uppercase tracking-tight text-black">
                    {tx.title}
                  </h4>
                  <p className="text-xs font-mono font-bold text-black/70">
                    {tx.subtitle} • {tx.date}
                  </p>
                </div>
              </div>

              <div
                className={`text-lg font-black font-mono px-2.5 py-1 border-2 border-black ${
                  tx.type === 'credit'
                    ? 'bg-[#00FF00] text-black'
                    : 'bg-[#f4f4f2] text-black'
                }`}
              >
                {tx.type === 'credit' ? '+' : ''}S$ {Math.abs(tx.amount).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
