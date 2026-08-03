import { LocationItem, Merchant, Promotion, ServiceItem, Transaction, OrderActivity } from '../types';

// The exact hotlinked images provided in user prompt
export const HOTLINKED_IMAGES = {
  foodPromo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlQFL_3rQh4MdHXt_NzA2V32dZHk63wHIgH-sWsCt45JMlNA3TAZ4L3T8UNQVSwljewzI-ckFhJ-pfH47rXMTJsJnuONPoRZt5EHv7Xxghga7y_NPvYGfL3Aq4rtH5MuKcQZbcogkVKeBChCJpnQ9f6N56XKjsCZ_-eqVpyyAxZ7Lpz0x8REiJBfayUnKs77vbkMR2gNRG7IIWm5w8vziOl82ybPnAolnVVin1EWfa_T-sLio4ysLU-g",
  martPromo: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8q-S_KiW8tKeAC-WBt8K-tk20KmXF5SiRJTT-h_B1yCGt6oVPNQzGj9JDubIwuVGhtpvnun3AnHeZW8jIQDDP0mYm05Wg5aLVO8DHk2Pa2JgulLjym51UX17mC7NB4pG76C0jszI1-qkWrA021eeAaIk7YWpKXsipphDbxdSniGIN2qwRBgLF1ATAA3wwkF6ZxUncVR6BjpDOizwAe-tKwiXlI1S29fVAC6IhPWd7TsCuE94YErN1TQ",
  burgerHaven: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOqpUuNYIqrAlyD4AcYl0iIKbWi0_KWFO_D7Snrn8z01uWbRzfiysg82XlMVcu1gBxhfoYsKD0k_s769E5DN0oy8lNzSSMNbh0UjeT9OTlqN9KfAd50gi6vNqSiqRbvhr3telhj68vUdzXzMV37B-yiw1eq1b__M3SSnXAl8ODHg6pXmP-eAKlWKRRVrW2hZOX9xgg-gFDeoP24m8O-nN8RZw6BGaY9HdIeqTl42hs8qVDZStG7gyAaw",
  sushiZen: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6a5SlIKm3qWQEgiqwoqCSQX8IdRQwQ2Ix1tsExJyxoDcFUFJP8oS5ftyZaRQhJp7FsmEUMZbkNok7Ij0XoNPaSk51EZlK3yJZ6dsEkZEd86TcbUpwvOIJABa0wklL8rqpFqx5QLEkRulSpgLLDhuHOzcp2COulGnD1Vn5GQ2y6E8ZRbRcyMM8x3HVdMsEMs22HzrO8u8U4UrEkYOIbiTM2Isdz0hs4CdtY8laXc_930ZvoBnaeuzaFg",
};

export const SAVED_LOCATIONS: LocationItem[] = [
  {
    id: '1',
    name: 'Current Location',
    address: '8 Marina View, Asia Square Tower 1, Singapore 018960',
    isDefault: true,
  },
  {
    id: '2',
    name: 'Home',
    address: '128 Orchard Road, #14-02 Residences, Singapore 238843',
  },
  {
    id: '3',
    name: 'Work',
    address: '10 Collyer Quay, Ocean Financial Centre, Singapore 049315',
  },
  {
    id: '4',
    name: 'Gym - Pure Fitness',
    address: '391A Orchard Road, Ngee Ann City #08-01',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  { id: 'food', title: 'Food', iconName: 'Utensils', bgHex: '#E8F5E9', iconHex: '#006e2e', targetScreen: 'food' },
  { id: 'mart', title: 'Mart', iconName: 'ShoppingBag', bgHex: '#FFF3E0', iconHex: '#FF9800', targetScreen: 'mart' },
  { id: 'transport', title: 'Transport', iconName: 'Car', bgHex: '#E3F2FD', iconHex: '#2196F3', targetScreen: 'transport' },
  { id: 'express', title: 'Express', iconName: 'Truck', bgHex: '#F3E5F5', iconHex: '#9C27B0', targetScreen: 'home' },
  { id: 'insurance', title: 'Insurance', iconName: 'ShieldCheck', bgHex: '#E0F2F1', iconHex: '#009688', targetScreen: 'home' },
  { id: 'giftcards', title: 'Gift Cards', iconName: 'Gift', bgHex: '#FFFDE7', iconHex: '#FBC02D', targetScreen: 'home' },
  { id: 'rewards', title: 'Rewards', iconName: 'Award', bgHex: '#FBE9E7', iconHex: '#FF5722', targetScreen: 'home' },
  { id: 'more', title: 'More', iconName: 'LayoutGrid', bgHex: '#F0EDED', iconHex: '#3D4A3D', targetScreen: 'home' },
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-1',
    title: '50% OFF your first Food order',
    subtitle: 'Valid for new users only',
    badge: 'LIMITED TIME',
    badgeBg: 'bg-[#ba1a1a]',
    image: HOTLINKED_IMAGES.foodPromo,
    targetService: 'food',
  },
  {
    id: 'promo-2',
    title: 'S$10 OFF Fresh Groceries',
    subtitle: 'Min. spend S$40',
    badge: 'GRABMART',
    badgeBg: 'bg-[#006e2e]',
    image: HOTLINKED_IMAGES.martPromo,
    targetService: 'mart',
  },
  {
    id: 'promo-3',
    title: 'S$4 OFF Any GrabCar Ride',
    subtitle: 'Use code: GOANYWHERE',
    badge: 'TRANSPORT',
    badgeBg: 'bg-[#2196F3]',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    targetService: 'transport',
  },
];

export const POPULAR_MERCHANTS: Merchant[] = [
  {
    id: 'burger-haven',
    name: 'Burger Haven',
    category: 'Burgers',
    cuisine: 'American • Western',
    rating: 4.8,
    deliveryTime: '15-20 min',
    distance: '1.2 km',
    deliveryFee: 1.99,
    image: HOTLINKED_IMAGES.burgerHaven,
    promoBadge: '50% OFF first order',
    menu: [
      {
        id: 'bh-1',
        name: 'Truffle Angus Double Cheeseburger',
        description: 'Double Angus beef patty, truffle aioli, aged cheddar, caramelized onions on brioche bun',
        price: 18.90,
        image: HOTLINKED_IMAGES.burgerHaven,
        popular: true,
        tag: 'Bestseller'
      },
      {
        id: 'bh-2',
        name: 'Crispy Smokehouse Bacon Burger',
        description: 'Applewood smoked bacon, crispy onion strings, BBQ glaze & melted swiss cheese',
        price: 16.50,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
        popular: true,
      },
      {
        id: 'bh-3',
        name: 'Golden Truffle Fries',
        description: 'Crispy shoestring fries tossed in white truffle oil and parmigiano-reggiano',
        price: 8.50,
        image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'bh-4',
        name: 'Artisan Matcha Vanilla Shake',
        description: 'Uji matcha green tea blended with Madagascar vanilla bean ice cream',
        price: 7.90,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
      }
    ]
  },
  {
    id: 'sushi-zen',
    name: 'Sushi Zen',
    category: 'Japanese',
    cuisine: 'Japanese • Sushi • Bento',
    rating: 4.6,
    deliveryTime: '25-30 min',
    distance: '2.8 km',
    deliveryFee: 2.49,
    image: HOTLINKED_IMAGES.sushiZen,
    promoBadge: 'Free delivery over S$35',
    menu: [
      {
        id: 'sz-1',
        name: 'Zen Signature Nigiri Platter (12pcs)',
        description: 'Otoro, Chutoro, Hamachi, Salmon Belly, Botan Ebi, Uni & Ikura with fresh wasabi',
        price: 36.80,
        image: HOTLINKED_IMAGES.sushiZen,
        popular: true,
        tag: 'Chef Special'
      },
      {
        id: 'sz-2',
        name: 'Aburi Salmon Mentai Roll',
        description: 'Flame-seared Norwegian salmon over crab meat & avocado roll topped with spicy mentaiko',
        price: 19.50,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80',
        popular: true,
      },
      {
        id: 'sz-3',
        name: 'Crispy Soft Shell Crab Tempura',
        description: 'Deep-fried whole premium soft shell crab served with tentsuyu dipping sauce',
        price: 15.80,
        image: 'https://images.unsplash.com/photo-1581781870027-04212e231e96?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'sz-4',
        name: 'Chashu Tonkotsu Ramen',
        description: '12-hour simmered pork bone broth with slow-braised chashu and Hanjuku egg',
        price: 17.50,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      }
    ]
  },
  {
    id: 'noodle-king',
    name: 'Noodle King Express',
    category: 'Noodles',
    cuisine: 'Chinese • Dim Sum',
    rating: 4.9,
    deliveryTime: '15-25 min',
    distance: '1.5 km',
    deliveryFee: 1.49,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    promoBadge: '20% OFF',
    menu: [
      {
        id: 'nk-1',
        name: 'Signature Spicy Szechuan Dan Dan Noodles',
        description: 'Hand-pulled wheat noodles with spicy peanut sauce, minced pork and chili oil',
        price: 13.50,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
        popular: true,
      },
      {
        id: 'nk-2',
        name: 'Steamed Pork Xiao Long Bao (6pcs)',
        description: 'Juicy broth-filled soup dumplings served with black vinegar & julienned ginger',
        price: 10.80,
        image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
        popular: true,
      }
    ]
  },
  {
    id: 'pizza-artisan',
    name: 'Napoli Pizza Artisan',
    category: 'Italian',
    cuisine: 'Italian • Pizza • Pasta',
    rating: 4.7,
    deliveryTime: '20-30 min',
    distance: '2.1 km',
    deliveryFee: 2.19,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    menu: [
      {
        id: 'pa-1',
        name: 'Wood-Fired Margherita D.O.P.',
        description: 'San Marzano tomatoes, fresh buffalo mozzarella, fragrant basil & extra virgin olive oil',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
        popular: true,
      }
    ]
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Burger Haven - GrabFood',
    subtitle: 'Paid with GrabPay Wallet',
    amount: -29.30,
    type: 'debit',
    date: 'Today, 1:15 PM',
    icon: 'Utensils'
  },
  {
    id: 'tx-2',
    title: 'Top Up via PayNow',
    subtitle: 'DBS Bank •••• 4821',
    amount: 100.00,
    type: 'credit',
    date: 'Yesterday, 6:40 PM',
    icon: 'PlusCircle'
  },
  {
    id: 'tx-3',
    title: 'GrabCar to Marina Bay Sands',
    subtitle: 'JustGrab • SGP 8129 C',
    amount: -18.50,
    type: 'debit',
    date: 'Aug 1, 9:20 AM',
    icon: 'Car'
  },
  {
    id: 'tx-4',
    title: 'GrabMart - Cold Storage',
    subtitle: 'Fresh Groceries delivery',
    amount: -42.80,
    type: 'debit',
    date: 'Jul 30, 4:10 PM',
    icon: 'ShoppingBag'
  }
];

export const MOCK_ACTIVITIES: OrderActivity[] = [
  {
    id: 'act-101',
    service: 'Food',
    title: 'Burger Haven',
    subtitle: '1x Truffle Angus Double Cheeseburger, 1x Golden Truffle Fries',
    amount: 29.30,
    status: 'Completed',
    time: 'Today, 1:15 PM',
    image: HOTLINKED_IMAGES.burgerHaven
  },
  {
    id: 'act-102',
    service: 'Transport',
    title: 'JustGrab to Orchard MRT',
    subtitle: 'Pick up from 8 Marina View',
    amount: 14.20,
    status: 'Completed',
    time: 'Yesterday, 8:45 AM',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'act-103',
    service: 'Mart',
    title: 'Cold Storage Fresh',
    subtitle: '6 items • Fresh produce & dairy',
    amount: 42.80,
    status: 'Completed',
    time: 'Jul 30, 4:10 PM',
    image: HOTLINKED_IMAGES.martPromo
  }
];
