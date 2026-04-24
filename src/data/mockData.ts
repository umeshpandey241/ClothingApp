import type {
  Product,
  Category,
  BannerSlide,
  FilterTag,
  Address,
  ShippingType,
  SavedCard,
  Order,
  AppNotification,
  Coupon,
  AuthUser,
} from '../types/types';

const EARTH_TONES = [
  { id: 'tan', name: 'Tan', hex: '#C9956B' },
  { id: 'gray', name: 'Gray', hex: '#9E9E9E' },
  { id: 'brown', name: 'Brown', hex: '#C07B4E' },
  { id: 'dark', name: 'Walnut', hex: '#8B5E3C' },
  { id: 'mocha', name: 'Mocha', hex: '#6B3F23' },
  { id: 'black', name: 'Black', hex: '#1A1A1A' },
];
const CLASSIC_TONES = [
  { id: 'white', name: 'White', hex: '#F5F0EB' },
  { id: 'cream', name: 'Cream', hex: '#E8D5B7' },
  { id: 'navy', name: 'Navy', hex: '#1B2A4A' },
  { id: 'black', name: 'Black', hex: '#1A1A1A' },
];
const PASTEL_TONES = [
  { id: 'yellow', name: 'Yellow', hex: '#F5C842' },
  { id: 'peach', name: 'Peach', hex: '#F4A97F' },
  { id: 'sage', name: 'Sage', hex: '#A8C5A0' },
  { id: 'sky', name: 'Sky', hex: '#A3C4E0' },
  { id: 'white', name: 'White', hex: '#FAFAFA' },
];

export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'b1',
    eyebrow: 'Limited offer',
    title: 'New\nCollection',
    subtitle: 'Discount 50% for the first transaction',
    ctaLabel: 'Shop Now',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80',
  },
  {
    id: 'b2',
    eyebrow: 'Best sellers',
    title: 'Summer\nTrends',
    subtitle: 'Curated styles for the warm season',
    ctaLabel: 'Explore',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80',
  },
  {
    id: 'b3',
    eyebrow: 'New arrivals',
    title: 'Autumn\nEssentials',
    subtitle: 'Layered looks & cozy textures',
    ctaLabel: 'Discover',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80',
  },
];

export const CATEGORIES: Category[] = [
  { id: 'tshirt', name: 'T-Shirt', icon: '👕' },
  { id: 'pant', name: 'Pant', icon: '👖' },
  { id: 'dress', name: 'Dress', icon: '👗' },
  { id: 'jacket', name: 'Jacket', icon: '🧥' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
  { id: 'bag', name: 'Bag', icon: '👜' },
];

export const FILTER_TAGS: FilterTag[] = [
  { id: 'all', label: 'All' },
  { id: 'newest', label: 'Newest' },
  { id: 'popular', label: 'Popular' },
  { id: 'men', label: 'Man' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Light Brown Jacket',
    styleLabel: "Female's Style",
    category: 'jacket',
    gender: 'women',
    price: 83.97,
    originalPrice: 167.94,
    rating: 4.9,
    reviewCount: 218,
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=85',
      'https://images.unsplash.com/photo-1548712693-5c96da3b0e74?w=300&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    colors: EARTH_TONES,
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    isNew: false,
    isFavorite: true,
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Brown Suite',
    styleLabel: "Men's Classic",
    category: 'jacket',
    gender: 'men',
    price: 120.0,
    rating: 5.0,
    reviewCount: 94,
    images: [
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=85',
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=300&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: CLASSIC_TONES,
    description: 'A timeless classic cut from premium wool blend fabric.',
    isNew: true,
    isFavorite: true,
    inStock: true,
  },
  {
    id: 'p3',
    name: 'Camel Overcoat',
    styleLabel: "Female's Style",
    category: 'jacket',
    gender: 'women',
    price: 83.97,
    originalPrice: 110.0,
    rating: 4.9,
    reviewCount: 176,
    images: [
      'https://images.unsplash.com/photo-1548712693-5c96da3b0e74?w=800&q=85',
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: EARTH_TONES,
    description: 'Effortlessly chic, crafted from a soft wool-cashmere blend.',
    isNew: false,
    isFavorite: true,
    inStock: true,
  },
  {
    id: 'p4',
    name: 'Yellow Shirt',
    styleLabel: 'Casual Wear',
    category: 'tshirt',
    gender: 'women',
    price: 120.0,
    rating: 5.0,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1533659828870-95ee305cee3e?w=800&q=85',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: PASTEL_TONES,
    description: 'A breezy button-down in warm sunshine yellow.',
    isNew: true,
    isFavorite: true,
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Floral Midi Dress',
    styleLabel: "Female's Style",
    category: 'dress',
    gender: 'women',
    price: 95.0,
    originalPrice: 130.0,
    rating: 4.7,
    reviewCount: 89,
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: PASTEL_TONES,
    description: 'Romantic floral print on a flowing midi silhouette.',
    isNew: false,
    isFavorite: false,
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Navy Blazer',
    styleLabel: "Men's Smart Casual",
    category: 'jacket',
    gender: 'men',
    price: 145.0,
    rating: 4.8,
    reviewCount: 143,
    images: [
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=85',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: CLASSIC_TONES,
    description: 'A versatile navy blazer in a modern slim fit.',
    isNew: false,
    isFavorite: true,
    inStock: true,
  },
  {
    id: 'p7',
    name: 'Linen Wide Trousers',
    styleLabel: 'Casual Wear',
    category: 'pant',
    gender: 'women',
    price: 68.0,
    rating: 4.6,
    reviewCount: 57,
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'sand', name: 'Sand', hex: '#D4B896' },
      { id: 'white', name: 'White', hex: '#F5F0EB' },
      { id: 'olive', name: 'Olive', hex: '#7D8C5A' },
    ],
    description: 'Easy-fitting wide-leg trousers cut from breathable linen.',
    isNew: true,
    isFavorite: false,
    inStock: true,
  },
  {
    id: 'p8',
    name: 'Canvas Tote Bag',
    styleLabel: 'Accessories',
    category: 'bag',
    gender: 'unisex',
    price: 42.0,
    rating: 4.5,
    reviewCount: 201,
    images: [
      'https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=800&q=85',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { id: 'natural', name: 'Natural', hex: '#E8D5B7' },
      { id: 'black', name: 'Black', hex: '#1A1A1A' },
    ],
    description: 'Spacious everyday tote in heavy-duty organic cotton canvas.',
    isNew: false,
    isFavorite: false,
    inStock: true,
  },
];

export const getProductById = (id: string) => PRODUCTS.find(p => p.id === id);
export const getNewArrivals = () => PRODUCTS.filter(p => p.isNew);
export const getTopRated = (min = 4.8) => PRODUCTS.filter(p => p.rating >= min);
export const getDiscountPercent = (p: Product) =>
  p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null;

export function filterProductsByTag(tagId: string): Product[] {
  switch (tagId) {
    case 'newest':
      return getNewArrivals();
    case 'popular':
      return getTopRated(4.7);
    case 'men':
      return PRODUCTS.filter(p => p.gender === 'men');
    case 'women':
      return PRODUCTS.filter(p => p.gender === 'women');
    default:
      return PRODUCTS;
  }
}

export const ADDRESSES: Address[] = [
  {
    id: 'home',
    label: 'Home',
    line1: '1901 Thornridge Cir.',
    line2: 'Shiloh, Hawaii 81063',
  },
  {
    id: 'office',
    label: 'Office',
    line1: '4517 Washington Ave.',
    line2: 'Manchester, Kentucky 39495',
  },
  {
    id: 'parents',
    label: "Parent's House",
    line1: '8502 Preston Rd.',
    line2: 'Inglewood, Maine 98380',
  },
];

export const SHIPPING_TYPES: ShippingType[] = [
  { id: 'economy', name: 'Economy', eta: '25 Aug 2025', price: 5 },
  { id: 'regular', name: 'Regular', eta: '24 Aug 2025', price: 10 },
  { id: 'express', name: 'Express', eta: '20 Aug 2025', price: 25 },
];

export const DEMO_CARDS: SavedCard[] = [
  {
    id: 'card-demo',
    holderName: 'Umesh Pandey',
    number: '4716962716358047',
    expiry: '02/30',
    cvv: '123',
    network: 'visa',
  },
];

export const ORDERS: Order[] = [
  {
    id: 'o1',
    productId: 'p1',
    name: 'Brown Jacket',
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&q=80',
    size: 'XL',
    qty: 1,
    price: 83.97,
    status: 'active',
    placedAt: '2025-08-10',
  },
  {
    id: 'o2',
    productId: 'p2',
    name: 'Brown Suite',
    image:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=300&q=80',
    size: 'XL',
    qty: 2,
    price: 120.0,
    status: 'active',
    placedAt: '2025-08-09',
  },
  {
    id: 'o3',
    productId: 'p3',
    name: 'Camel Overcoat',
    image:
      'https://images.unsplash.com/photo-1548712693-5c96da3b0e74?w=300&q=80',
    size: 'M',
    qty: 1,
    price: 83.97,
    status: 'active',
    placedAt: '2025-08-08',
  },
  {
    id: 'o7',
    productId: 'p1',
    name: 'Brown Jacket',
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&q=80',
    size: 'XL',
    qty: 1,
    price: 83.97,
    status: 'completed',
    placedAt: '2025-07-20',
  },
  {
    id: 'o8',
    productId: 'p2',
    name: 'Brown Suite',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&q=80',
    size: 'L',
    qty: 1,
    price: 120.0,
    status: 'completed',
    placedAt: '2025-07-18',
  },
  {
    id: 'o13',
    productId: 'p4',
    name: 'Yellow Shirt',
    image:
      'https://images.unsplash.com/photo-1533659828870-95ee305cee3e?w=300&q=80',
    size: 'S',
    qty: 2,
    price: 83.97,
    status: 'cancelled',
    placedAt: '2025-06-25',
  },
];

export const getOrdersByStatus = (status: Order['status']) =>
  ORDERS.filter(o => o.status === status);
export const getOrderById = (id: string) => ORDERS.find(o => o.id === id);

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    type: 'order_shipped',
    title: 'Order Shipped',
    body: 'Your Brown Jacket has been shipped and is on its way.',
    time: '1h',
    date: 'today',
    read: false,
  },
  {
    id: 'n2',
    type: 'flash_sale',
    title: 'Flash Sale Alert',
    body: 'Up to 50% off on selected items for the next 24 hours.',
    time: '1h',
    date: 'today',
    read: false,
  },
  {
    id: 'n3',
    type: 'review_request',
    title: 'Product Review Request',
    body: 'How was your Brown Suite? Share your experience with us.',
    time: '1h',
    date: 'today',
    read: false,
  },
  {
    id: 'n4',
    type: 'order_shipped',
    title: 'Order Shipped',
    body: 'Your Camel Overcoat has been dispatched.',
    time: '1d',
    date: 'yesterday',
    read: true,
  },
  {
    id: 'n5',
    type: 'payment_added',
    title: 'New Paypal Added',
    body: 'PayPal account successfully linked to your profile.',
    time: '1d',
    date: 'yesterday',
    read: true,
  },
  {
    id: 'n6',
    type: 'flash_sale',
    title: 'Flash Sale Alert',
    body: 'Weekend special: extra 10% off with code WEEKEND10.',
    time: '2d',
    date: 'yesterday',
    read: true,
  },
];

export const COUPONS: Coupon[] = [
  {
    id: 'cp1',
    code: 'WELCOME200',
    subtitle: 'Add items worth ₹2 more to unlock',
    description: 'Get 50% OFF',
    minCartValue: 2,
  },
  {
    id: 'cp2',
    code: 'CASHBACK12',
    subtitle: 'Add items worth ₹2 more to unlock',
    description: 'Up to ₹12 cashback',
    minCartValue: 2,
  },
  {
    id: 'cp3',
    code: 'FEST2COST',
    subtitle: 'Add items worth ₹28 more to unlock',
    description: 'Get 50% OFF for Combo',
    minCartValue: 28,
  },
  {
    id: 'cp4',
    code: 'SAVE30NOW',
    subtitle: 'Add items worth ₹50 more to unlock',
    description: 'Flat 30% on first order',
    minCartValue: 50,
  },
];

export const DEMO_USER: AuthUser = {
  id: 'user-1',
  name: 'Umesh Pandey',
  email: 'demo@fashion.com',
  avatar:
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
};

export const maskCardNumber = (raw: string) =>
  '**** **** **** ' + raw.replace(/\D/g, '').slice(-4);
export const formatCardNumber = (raw: string) =>
  raw
    .replace(/\D/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim();
