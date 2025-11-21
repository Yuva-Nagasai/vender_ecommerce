export interface Vendor {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  description: string;
  rating: number;
  is_verified: boolean;
  total_sales: number;
}

export interface Product {
  id: string;
  vendor_id: string;
  vendor?: Vendor;
  name: string;
  description: string;
  price: number;
  original_price?: number;
  category: string;
  image_url?: string;
  stock: number;
  rating: number;
  total_reviews: number;
  is_featured: boolean;
  uv_match_score: number;
}

export interface LoyaltyPoints {
  id: string;
  user_id: string;
  points: number;
  lifetime_points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  updated_at: string;
}

export interface Referral {
  id: string;
  referrer_id: string;
  referred_id: string;
  status: 'pending' | 'completed' | 'rewarded';
  reward_points: number;
  created_at: string;
}

export interface ChainBenefit {
  id: string;
  user_id: string;
  benefit_type: 'purchase_streak' | 'vendor_loyalty' | 'category_expert';
  level: number;
  multiplier: number;
  expires_at?: string;
  created_at: string;
}
