import { useState } from 'react';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { Dashboard } from './components/Dashboard';
import { LayoutDashboard, Store } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'dashboard'>('marketplace');

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`tab-btn flex items-center gap-2 whitespace-nowrap ${activeTab === 'marketplace' ? 'active' : ''}`}
          >
            <Store className="w-5 h-5" />
            Marketplace
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`tab-btn flex items-center gap-2 whitespace-nowrap ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
        </div>

        <div className="animate-fade-in">
          {activeTab === 'marketplace' ? <ProductGrid /> : <Dashboard />}
        </div>
      </main>

      <footer className="mt-20 border-t border-white/10 py-12">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg text-primary mb-4">NEXUS Platform</h3>
              <p className="text-sm text-secondary leading-relaxed">
                Ultra-modern multi-vendor marketplace with enterprise-grade loyalty and rewards system.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-4">Marketplace</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li className="hover:text-accent cursor-pointer transition-colors">All Products</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Featured Items</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Verified Vendors</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Categories</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-4">Rewards</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li className="hover:text-accent cursor-pointer transition-colors">Loyalty Program</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Referral System</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Chain Benefits</li>
                <li className="hover:text-accent cursor-pointer transition-colors">UV Matching</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li className="hover:text-accent cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Contact Us</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Vendor Portal</li>
                <li className="hover:text-accent cursor-pointer transition-colors">Terms & Privacy</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center">
            <p className="text-sm text-secondary">
              © 2026 NEXUS Multi-Vendor Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
