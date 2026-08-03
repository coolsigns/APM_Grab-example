/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { WalletCard } from './components/WalletCard';
import { ServiceGrid } from './components/ServiceGrid';
import { PromotionsCarousel } from './components/PromotionsCarousel';
import { MerchantSection } from './components/MerchantSection';
import { BottomNav } from './components/BottomNav';
import { MerchantDetailModal } from './components/MerchantDetailModal';
import { LocationModal } from './components/LocationModal';
import { CartModal } from './components/CartModal';
import { ActivityScreen } from './components/ActivityScreen';
import { PaymentScreen } from './components/PaymentScreen';
import { MessagesScreen } from './components/MessagesScreen';
import { AccountScreen } from './components/AccountScreen';
import {
  SAVED_LOCATIONS,
  SERVICES_LIST,
  PROMOTIONS,
  POPULAR_MERCHANTS,
  MOCK_TRANSACTIONS,
  MOCK_ACTIVITIES,
} from './data/mockData';
import {
  ScreenType,
  LocationItem,
  Merchant,
  MenuItem,
  CartItem,
  Promotion,
} from './types';
import { ArrowLeft, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function App() {
  // Navigation & Screen state
  const [activeScreen, setActiveScreen] = useState<ScreenType>('home');
  const [selectedServiceFilter, setSelectedServiceFilter] = useState<string | null>(null);

  // Delivery Location State
  const [currentLocation, setCurrentLocation] = useState<LocationItem>(
    SAVED_LOCATIONS[0]
  );
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Wallet State
  const [walletBalance, setWalletBalance] = useState(142.50);
  const [points, setPoints] = useState(2480);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

  // Merchants & Menu Modal State
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(
    null
  );

  // Cart / Order State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccessMsg, setOrderSuccessMsg] = useState<string | null>(null);

  // Activity State
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);

  // Notifications State
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  // Handlers
  const handleSelectService = (serviceId: string) => {
    if (serviceId === 'food' || serviceId === 'mart') {
      setSelectedServiceFilter(serviceId);
      setActiveScreen('home');
      window.scrollTo({ top: 380, behavior: 'smooth' });
    } else if (serviceId === 'transport') {
      alert("GrabTransport: Tap to book JustGrab, GrabCar, or GrabTaxi around Singapore.");
    } else if (serviceId === 'express') {
      alert("GrabExpress: Instant parcel and document courier delivery.");
    } else {
      setSelectedServiceFilter(null);
    }
  };

  const handleSelectPromotion = (promo: Promotion) => {
    if (promo.targetService === 'food') {
      setSelectedServiceFilter('food');
      window.scrollTo({ top: 380, behavior: 'smooth' });
    } else if (promo.targetService === 'mart') {
      setSelectedServiceFilter('mart');
      window.scrollTo({ top: 380, behavior: 'smooth' });
    } else {
      alert(`Promotion Applied: ${promo.title}`);
    }
  };

  const handleAddToCart = (item: MenuItem, merchant: Merchant) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (ci) =>
          ci.menuItem.id === item.id && ci.merchantId === merchant.id
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            menuItem: item,
            quantity: 1,
            merchantId: merchant.id,
            merchantName: merchant.name,
          },
        ];
      }
    });
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCheckout = () => {
    const subtotal = cart.reduce(
      (acc, item) => acc + item.menuItem.price * item.quantity,
      0
    );
    const total = subtotal + (cart.length > 0 ? 1.99 : 0);

    if (walletBalance < total) {
      alert("Insufficient GrabPay Wallet balance. Please top up S$ " + (total - walletBalance).toFixed(2));
      return;
    }

    // Deduct balance & award points (10 points per S$1)
    setWalletBalance((prev) => prev - total);
    const earnedPoints = Math.round(total * 10);
    setPoints((prev) => prev + earnedPoints);

    // Create new transaction
    const newTx = {
      id: `tx-${Date.now()}`,
      title: `${cart[0].merchantName} - GrabFood`,
      subtitle: `Paid with GrabPay Wallet • +${earnedPoints} Pts`,
      amount: -total,
      type: 'debit' as const,
      date: 'Just Now',
      icon: 'Utensils',
    };
    setTransactions((prev) => [newTx, ...prev]);

    // Create activity record
    const newAct = {
      id: `act-${Math.floor(Math.random() * 900) + 100}`,
      service: 'Food' as const,
      title: cart[0].merchantName,
      subtitle: `${cart.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(', ')}`,
      amount: total,
      status: 'In Transit' as const,
      time: 'Just Now',
      image: selectedMerchant?.image || POPULAR_MERCHANTS[0].image,
    };
    setActivities((prev) => [newAct, ...prev]);

    // Close and confirm
    setIsCartOpen(false);
    setSelectedMerchant(null);
    setCart([]);
    setOrderSuccessMsg(`ORDER ACCEPTED! S$ ${total.toFixed(2)} DEDUCTED • +${earnedPoints} POINTS EARNED`);
    setTimeout(() => {
      setOrderSuccessMsg(null);
    }, 4500);
  };

  const handleTopUp = () => {
    const amount = 50.00;
    setWalletBalance((prev) => prev + amount);
    const newTx = {
      id: `tx-${Date.now()}`,
      title: 'Top Up via PayNow',
      subtitle: 'Instant DBS Bank transfer',
      amount: amount,
      type: 'credit' as const,
      date: 'Just Now',
      icon: 'PlusCircle',
    };
    setTransactions((prev) => [newTx, ...prev]);
    alert("S$ 50.00 added to your GrabPay Wallet via PayNow!");
  };

  // Filter merchants based on search query or service tag
  const filteredMerchants = POPULAR_MERCHANTS.filter((m) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesService =
      !selectedServiceFilter ||
      (selectedServiceFilter === 'food' &&
        (m.category === 'Burgers' ||
          m.category === 'Japanese' ||
          m.category === 'Noodles' ||
          m.category === 'Italian')) ||
      (selectedServiceFilter === 'mart' && m.category === 'Mart');

    return matchesSearch && matchesService;
  });

  return (
    <div className="min-h-screen bg-[#f4f4f2] text-black flex flex-col font-sans pb-20">
      {/* Top Banner Accent in Bold Typography style */}
      <Header
        currentLocation={currentLocation}
        onOpenAddressModal={() => setIsLocationModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNotifications={() => {
          setUnreadNotifications(0);
          setActiveScreen('messages');
        }}
        unreadCount={unreadNotifications}
      />

      {/* Main Container */}
      <main className="mt-32 px-4 max-w-5xl mx-auto w-full space-y-6 flex-1">
        {/* Toast alert when an order succeeds */}
        {orderSuccessMsg && (
          <div className="bg-[#00FF00] text-black border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000] flex items-center justify-between animate-bounce">
            <div className="flex items-center gap-2 font-black text-sm uppercase tracking-tight">
              <CheckCircle2 className="w-5 h-5 text-black" />
              <span>{orderSuccessMsg}</span>
            </div>
            <button
              onClick={() => setActiveScreen('activity')}
              className="bg-black text-[#00FF00] px-3 py-1 text-xs font-mono font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
            >
              VIEW ACTIVITY
            </button>
          </div>
        )}

        {/* ACTIVE SCREEN RENDERING */}
        {activeScreen === 'home' && (
          <div className="space-y-6">
            {/* Wallet Bento Card */}
            <WalletCard
              balance={walletBalance}
              points={points}
              onTopUp={handleTopUp}
              onPay={() => alert("Scan QR to Pay with GrabPay balance")}
              onTransfer={() => alert("Transfer GrabPay credits to mobile contact")}
              onHistory={() => setActiveScreen('payment')}
            />

            {/* Service Grid matching exact 8 icons from screenshot */}
            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]">
              <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60">
                  // QUICK ACCESS SERVICES
                </span>
                {selectedServiceFilter && (
                  <button
                    onClick={() => setSelectedServiceFilter(null)}
                    className="text-[11px] font-mono font-black uppercase tracking-wider bg-black text-[#00FF00] px-2 py-0.5"
                  >
                    SHOWING: {selectedServiceFilter.toUpperCase()} • RESET (X)
                  </button>
                )}
              </div>

              <ServiceGrid
                services={SERVICES_LIST}
                onSelectService={handleSelectService}
              />
            </div>

            {/* Promotions Carousel */}
            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]">
              <PromotionsCarousel
                promotions={PROMOTIONS}
                onSelectPromotion={handleSelectPromotion}
                onSeeAll={() => {
                  window.scrollTo({ top: 700, behavior: 'smooth' });
                }}
              />
            </div>

            {/* Popular Near You Merchants */}
            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]">
              <MerchantSection
                merchants={filteredMerchants}
                onSelectMerchant={(m) => setSelectedMerchant(m)}
                title="POPULAR NEAR YOU"
                subtitle="// TOP RATED VENDORS IN REGION"
              />
            </div>
          </div>
        )}

        {activeScreen === 'activity' && (
          <ActivityScreen
            activities={activities}
            onBack={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'payment' && (
          <PaymentScreen
            balance={walletBalance}
            points={points}
            transactions={transactions}
            onBack={() => setActiveScreen('home')}
            onTopUp={handleTopUp}
          />
        )}

        {activeScreen === 'messages' && (
          <MessagesScreen onBack={() => setActiveScreen('home')} />
        )}

        {activeScreen === 'account' && (
          <AccountScreen
            onBack={() => setActiveScreen('home')}
            onOpenLocations={() => setIsLocationModalOpen(true)}
          />
        )}
      </main>

      {/* Decorative Brutalist Footer (matching Bold Typography Studio.Core aesthetic) */}
      <footer className="h-12 flex items-center px-4 max-w-5xl mx-auto w-full bg-black text-white justify-between border-t-4 border-black text-[10px] font-mono font-bold tracking-widest uppercase mb-16">
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-[#00FF00] rounded-none"></div>
            <span className="text-[#00FF00]">SYSTEM ONLINE</span>
          </div>
          <span className="opacity-60 hidden sm:inline">REGION: SG-01 // GRAB.CORE</span>
        </div>
        <div>
          SUPER APP V2.4 • <span className="text-[#00FF00]">BOLD TYPOGRAPHY</span>
        </div>
      </footer>

      {/* Bottom Navigation */}
      <BottomNav
        activeScreen={activeScreen}
        onSelectScreen={(screen) => setActiveScreen(screen)}
      />

      {/* Modals */}
      <MerchantDetailModal
        merchant={selectedMerchant}
        onClose={() => setSelectedMerchant(null)}
        onAddToCart={handleAddToCart}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        locations={SAVED_LOCATIONS}
        currentLocation={currentLocation}
        onSelectLocation={(loc) => setCurrentLocation(loc)}
      />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
        balance={walletBalance}
      />
    </div>
  );
}
