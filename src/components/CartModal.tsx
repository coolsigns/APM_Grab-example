import React from 'react';
import { X, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  balance: number;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cart,
  onRemoveItem,
  onClearCart,
  onCheckout,
  balance,
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 1.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex justify-center items-center p-4 animate-fade-in">
      <div className="bg-white border-4 border-black w-full max-w-lg shadow-[8px_8px_0px_0px_#00FF00] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header bar */}
        <div className="bg-black text-white px-4 py-3 flex justify-between items-center border-b-2 border-black">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00FF00]">
            // ACTIVE ORDER // CHECKOUT PROCESSOR
          </span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#00FF00] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-16 h-16 bg-[#f4f4f2] border-4 border-black flex items-center justify-center mx-auto text-2xl font-black">
              0
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-black">
              NO ITEMS IN ORDER
            </h3>
            <p className="text-xs font-mono font-bold uppercase text-black/60">
              SELECT ITEMS FROM POPULAR MERCHANTS TO BUILD YOUR ORDER
            </p>
            <button
              onClick={onClose}
              className="bg-black text-[#00FF00] border-2 border-black px-6 py-2.5 text-xs font-black uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors shadow-[4px_4px_0px_0px_#000]"
            >
              EXPLORE VENDORS
            </button>
          </div>
        ) : (
          <>
            {/* Cart Header */}
            <div className="p-4 border-b-2 border-black flex justify-between items-center bg-[#f4f4f2]">
              <div>
                <h3 className="text-lg font-black uppercase tracking-tight text-black">
                  MERCHANT: {cart[0].merchantName}
                </h3>
                <span className="text-xs font-mono font-bold text-black/70">
                  {cart.length} ITEMS SELECTED
                </span>
              </div>
              <button
                onClick={onClearCart}
                className="text-xs font-mono font-black uppercase tracking-wider text-[#ba1a1a] border border-[#ba1a1a] px-2 py-1 hover:bg-[#ba1a1a] hover:text-white transition-colors"
              >
                CLEAR ORDER
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item, idx) => (
                <div
                  key={`${item.menuItem.id}-${idx}`}
                  className="bg-white border-2 border-black p-3 flex justify-between items-center shadow-[2px_2px_0px_0px_#000]"
                >
                  <div className="flex gap-3 items-center">
                    <span className="w-7 h-7 bg-black text-[#00FF00] font-mono font-black flex items-center justify-center border border-black">
                      {item.quantity}x
                    </span>
                    <div>
                      <h4 className="text-sm font-black uppercase tracking-tight text-black">
                        {item.menuItem.name}
                      </h4>
                      <span className="text-xs font-mono font-bold text-black/70">
                        S$ {(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="p-1 text-black hover:text-[#ba1a1a] transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Payment Summary & Checkout Button */}
            <div className="bg-[#f4f4f2] border-t-4 border-black p-4 space-y-3">
              <div className="space-y-1 text-xs font-mono font-bold text-black">
                <div className="flex justify-between">
                  <span>SUBTOTAL</span>
                  <span>S$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>DELIVERY FEE</span>
                  <span>S$ {deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-black border-t-2 border-black pt-1 mt-1">
                  <span>TOTAL DUE</span>
                  <span className="text-[#00FF00] bg-black px-2 py-0.5">
                    S$ {total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Wallet payment check */}
              <div className="bg-white border-2 border-black p-2.5 flex items-center justify-between text-xs font-mono font-bold">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-black" />
                  <span>PAYMENT SOURCE: GRABPAY</span>
                </div>
                <span className="font-black text-black">
                  BAL: S$ {balance.toFixed(2)}
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-[#00FF00] text-black border-4 border-black py-3 text-sm font-black uppercase tracking-widest hover:bg-black hover:text-[#00FF00] transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              >
                <span>CONFIRM ORDER (S$ {total.toFixed(2)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
