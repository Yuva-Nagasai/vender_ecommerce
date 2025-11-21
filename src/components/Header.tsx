import { Search, ShoppingBag, User, Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { GlassCard } from './GlassCard';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 header-blur border-b border-white/10">
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-pink-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                NEXUS
              </h1>
              <p className="text-[10px] text-secondary">Multi-Vendor Platform</p>
            </div>
          </div>

          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
              <input
                type="text"
                placeholder="Search products, vendors, categories..."
                className="w-full pl-12 pr-4 py-3.5 bg-surface/50 border border-white/10 rounded-xl text-primary placeholder:text-secondary focus:outline-none focus:border-accent/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="icon-btn"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <button className="icon-btn relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                3
              </span>
            </button>

            <button className="icon-btn">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="md:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-3 py-2.5 bg-surface/50 border border-white/10 rounded-xl text-sm text-primary placeholder:text-secondary focus:outline-none focus:border-accent/50 transition-all"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
