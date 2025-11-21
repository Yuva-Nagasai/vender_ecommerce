import { Product, Vendor, LoyaltyPoints, Referral, ChainBenefit } from '../types';

export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'NeoTech Innovations',
    slug: 'neotech',
    logo_url: 'https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Cutting-edge technology for tomorrow',
    rating: 4.9,
    is_verified: true,
    total_sales: 15420
  },
  {
    id: '2',
    name: 'Quantum Designs',
    slug: 'quantum',
    logo_url: 'https://images.pexels.com/photos/1191710/pexels-photo-1191710.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Premium design meets function',
    rating: 4.8,
    is_verified: true,
    total_sales: 12890
  },
  {
    id: '3',
    name: 'Apex Lifestyle',
    slug: 'apex',
    logo_url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Elevate your everyday',
    rating: 4.7,
    is_verified: true,
    total_sales: 9560
  },
  {
    id: '4',
    name: 'Fusion Collective',
    slug: 'fusion',
    logo_url: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Where innovation meets style',
    rating: 4.9,
    is_verified: true,
    total_sales: 18200
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    vendor_id: '1',
    name: 'HyperCore X1 Processor',
    description: 'Next-gen quantum computing module with AI acceleration',
    price: 1299.99,
    original_price: 1599.99,
    category: 'Electronics',
    image_url: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 42,
    rating: 4.9,
    total_reviews: 1243,
    is_featured: true,
    uv_match_score: 98
  },
  {
    id: '2',
    vendor_id: '2',
    name: 'Aurora Smart Display',
    description: 'Holographic projection display with gesture control',
    price: 899.99,
    original_price: 1099.99,
    category: 'Electronics',
    image_url: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 28,
    rating: 4.8,
    total_reviews: 876,
    is_featured: true,
    uv_match_score: 95
  },
  {
    id: '3',
    vendor_id: '3',
    name: 'Zenith Comfort Chair',
    description: 'Ergonomic chair with adaptive posture technology',
    price: 549.99,
    original_price: 699.99,
    category: 'Furniture',
    image_url: 'https://images.pexels.com/photos/1957477/pexels-photo-1957477.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 65,
    rating: 4.7,
    total_reviews: 542,
    is_featured: false,
    uv_match_score: 92
  },
  {
    id: '4',
    vendor_id: '4',
    name: 'Pulse Audio System',
    description: 'Spatial audio system with neural sound mapping',
    price: 2499.99,
    original_price: 2999.99,
    category: 'Audio',
    image_url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 18,
    rating: 5.0,
    total_reviews: 321,
    is_featured: true,
    uv_match_score: 99
  },
  {
    id: '5',
    vendor_id: '1',
    name: 'Neural Smartwatch V3',
    description: 'Biometric tracking with real-time health insights',
    price: 399.99,
    original_price: 499.99,
    category: 'Wearables',
    image_url: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 156,
    rating: 4.6,
    total_reviews: 2891,
    is_featured: false,
    uv_match_score: 88
  },
  {
    id: '6',
    vendor_id: '2',
    name: 'Prism LED Smart Lamp',
    description: 'Ambient lighting with circadian rhythm sync',
    price: 179.99,
    category: 'Home',
    image_url: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 93,
    rating: 4.8,
    total_reviews: 678,
    is_featured: false,
    uv_match_score: 91
  },
  {
    id: '7',
    vendor_id: '3',
    name: 'Velocity Pro Backpack',
    description: 'Tech-integrated backpack with wireless charging',
    price: 249.99,
    original_price: 329.99,
    category: 'Accessories',
    image_url: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 47,
    rating: 4.7,
    total_reviews: 445,
    is_featured: false,
    uv_match_score: 89
  },
  {
    id: '8',
    vendor_id: '4',
    name: 'Infinity VR Headset',
    description: 'Ultra-wide FOV virtual reality with eye tracking',
    price: 799.99,
    original_price: 999.99,
    category: 'Electronics',
    image_url: 'https://images.pexels.com/photos/4009599/pexels-photo-4009599.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 31,
    rating: 4.9,
    total_reviews: 1567,
    is_featured: true,
    uv_match_score: 97
  }
];

export const mockLoyalty: LoyaltyPoints = {
  id: '1',
  user_id: 'demo-user',
  points: 8542,
  lifetime_points: 24890,
  tier: 'Platinum',
  updated_at: new Date().toISOString()
};

export const mockReferrals: Referral[] = [
  {
    id: '1',
    referrer_id: 'demo-user',
    referred_id: 'user-2',
    status: 'rewarded',
    reward_points: 500,
    created_at: '2025-01-15T10:30:00Z'
  },
  {
    id: '2',
    referrer_id: 'demo-user',
    referred_id: 'user-3',
    status: 'completed',
    reward_points: 500,
    created_at: '2025-02-20T14:15:00Z'
  },
  {
    id: '3',
    referrer_id: 'demo-user',
    referred_id: 'user-4',
    status: 'pending',
    reward_points: 500,
    created_at: '2025-03-10T09:45:00Z'
  }
];

export const mockChainBenefits: ChainBenefit[] = [
  {
    id: '1',
    user_id: 'demo-user',
    benefit_type: 'purchase_streak',
    level: 7,
    multiplier: 1.5,
    expires_at: '2025-12-31T23:59:59Z',
    created_at: '2025-01-01T00:00:00Z'
  },
  {
    id: '2',
    user_id: 'demo-user',
    benefit_type: 'vendor_loyalty',
    level: 4,
    multiplier: 1.3,
    created_at: '2025-01-15T00:00:00Z'
  },
  {
    id: '3',
    user_id: 'demo-user',
    benefit_type: 'category_expert',
    level: 3,
    multiplier: 1.2,
    created_at: '2025-02-01T00:00:00Z'
  }
];
