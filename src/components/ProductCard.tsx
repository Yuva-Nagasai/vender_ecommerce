import { Product } from '../types';
import { Star, ShoppingCart, Zap } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  return (
    <GlassCard hover className="product-card group">
      <div className="relative overflow-hidden rounded-t-2xl aspect-square">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.is_featured && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
            <span className="text-xs font-bold text-white">FEATURED</span>
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-gradient-to-br from-red-500 to-pink-600 rounded-full">
            <span className="text-xs font-bold text-white">-{discount}%</span>
          </div>
        )}
        <div className="absolute bottom-4 right-4 w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xs font-bold text-white">{product.uv_match_score}</div>
            <div className="text-[9px] text-white/80">UV</div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg leading-tight flex-1 pr-2 text-primary">
            {product.name}
          </h3>
        </div>

        <p className="text-sm text-secondary mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-primary">{product.rating}</span>
          </div>
          <span className="text-xs text-secondary">({product.total_reviews} reviews)</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-accent">${product.price}</span>
              {product.original_price && (
                <span className="text-sm text-secondary line-through">${product.original_price}</span>
              )}
            </div>
            <span className="text-xs text-secondary">Stock: {product.stock}</span>
          </div>

          <button className="btn-primary flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
