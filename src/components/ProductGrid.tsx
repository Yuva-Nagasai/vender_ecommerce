import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { mockProducts, mockVendors } from '../data/mockData';
import { Filter, Grid, List } from 'lucide-react';
import { GlassCard } from './GlassCard';

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['all', ...new Set(mockProducts.map(p => p.category))];

  const filteredProducts = selectedCategory === 'all'
    ? mockProducts
    : mockProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary mb-2">Featured Products</h2>
          <p className="text-secondary">Discover premium items from verified vendors</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`icon-btn ${viewMode === 'grid' ? 'bg-accent text-white' : ''}`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`icon-btn ${viewMode === 'list' ? 'bg-accent text-white' : ''}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      <GlassCard className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Filter className="w-5 h-5 text-secondary" />
          <span className="text-sm font-semibold text-secondary">Filter:</span>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-surface/50 text-secondary hover:bg-surface'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <GlassCard className="p-8">
        <h3 className="text-2xl font-bold text-primary mb-6 text-center">Verified Vendors</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {mockVendors.map(vendor => (
            <div key={vendor.id} className="group cursor-pointer">
              <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-surface/30">
                <img
                  src={vendor.logo_url}
                  alt={vendor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {vendor.is_verified && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <h4 className="font-bold text-sm text-primary mb-1 group-hover:text-accent transition-colors">
                {vendor.name}
              </h4>
              <div className="flex items-center gap-1 text-xs text-secondary">
                <span>{vendor.rating}</span>
                <span>•</span>
                <span>{vendor.total_sales.toLocaleString()} sales</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
