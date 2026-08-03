export type ScreenType = 'home' | 'food' | 'mart' | 'transport' | 'activity' | 'payment' | 'messages' | 'account';

export interface LocationItem {
  id: string;
  name: string;
  address: string;
  isDefault?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  tag?: string;
}

export interface Merchant {
  id: string;
  name: string;
  category: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  distance: string;
  deliveryFee: number;
  image: string;
  promoBadge?: string;
  menu: MenuItem[];
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeBg: string;
  image: string;
  targetService: 'food' | 'mart' | 'transport';
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  bgHex: string;
  iconHex: string;
  targetScreen: ScreenType;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  merchantId: string;
  merchantName: string;
  notes?: string;
}

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: 'debit' | 'credit';
  date: string;
  icon: string;
}

export interface OrderActivity {
  id: string;
  service: 'Food' | 'Mart' | 'Transport' | 'Express';
  title: string;
  subtitle: string;
  amount: number;
  status: 'Completed' | 'In Transit' | 'Processing';
  time: string;
  image?: string;
}
