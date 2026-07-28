import React, { useState, useMemo } from 'react';
import { CATEGORIES } from '../data/productsData';
import ProductCard from './ProductCard';
import { Search, Sparkles, UtensilsCrossed, Shirt, Box, SprayCan, Droplets, FilterX, Star } from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Star,
  UtensilsCrossed,
  Shirt,
  Box,
  SprayCan,
  Droplets,
};

export default function ProductCatalog({ products = [], onQuickView, activeCategory, setActiveCategory, catalogRef }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic Filtered product logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      let matchesCategory = false;
      if (activeCategory === 'all') {
        matchesCategory = true;
      } else if (activeCategory === 'main') {
        matchesCategory = product.isMain === true;
      } else {
        matchesCategory = product.category === activeCategory;
      }

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.titleGujarati.toLowerCase().includes(query) ||
        product.titleEnglish.toLowerCase().includes(query) ||
        (product.description && product.description.toLowerCase().includes(query)) ||
        (product.size && product.size.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <section ref={catalogRef} id="products" className="py-12 lg:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-black text-amber-800 dark:text-amber-400 border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-700 dark:text-amber-400" style={{ animationDuration: '6s' }} />
            <span>MARUTI CHEMICALS CATALOG</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-slate-100">
            અમારી તમામ <span className="bg-gradient-to-r from-sky-600 via-emerald-600 to-amber-600 dark:from-sky-400 dark:via-emerald-400 dark:to-amber-400 bg-clip-text text-transparent">"વિશ્વા" બ્રાન્ડ</span> પ્રોડક્ટ્સ
          </h2>
          <p className="text-sm sm:text-base text-slate-950 dark:text-slate-200 font-extrabold">
            નીચે આપેલી કેટેગરી અથવા સર્ચ બાર દ્વારા તમારી જરૂરિયાત મુજબની પ્રોડક્ટ શોધો. (કુલ {products.length} પ્રોડક્ટ્સ ઉપલબ્ધ)
          </p>
        </div>

        {/* Search & Category Filter Controls Bar */}
        <div className="space-y-6 mb-10">
          
          {/* Search Input Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-slate-700 dark:text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="પ્રોડક્ટનું નામ અથવા કદ શોધો (દા.ત. 5L, વાસણ લીકવીડ, પાવડર, ફીનાઇલ...)"
              className="glass-input pl-12 pr-10 shadow-lg text-slate-950 dark:text-slate-100 placeholder:text-slate-700 dark:placeholder:text-slate-400 font-extrabold"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-slate-900 hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-100 p-1"
              >
                સાફ કરો
              </button>
            )}
          </div>

          {/* Category Tabs Scroll Bar */}
          <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const IconComponent = ICON_MAP[cat.icon] || Sparkles;
              const count =
                cat.id === 'all'
                  ? products.length
                  : cat.id === 'main'
                  ? products.filter((p) => p.isMain).length
                  : products.filter((p) => p.category === cat.id).length;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`glass-pill px-4 py-2.5 text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer transition-all ${
                    isActive
                      ? 'active bg-gradient-to-r from-sky-500 to-emerald-500 border-transparent text-white shadow-lg'
                      : 'text-slate-950 dark:text-slate-100 hover:bg-slate-500/15'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 ${cat.id === 'main' ? 'text-amber-500 fill-amber-500' : ''}`} />
                  <span>{cat.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      isActive
                        ? 'bg-white/30 text-white'
                        : 'bg-slate-900/10 text-slate-950 dark:bg-slate-500/20 dark:text-slate-200'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="glass-panel max-w-md mx-auto p-8 text-center space-y-4 my-12">
            <FilterX className="w-12 h-12 mx-auto text-amber-500" />
            <h3 className="text-xl font-black text-slate-950 dark:text-slate-100">કોઈ પ્રોડક્ટ મળી નથી</h3>
            <p className="text-xs text-slate-900 dark:text-slate-200 font-bold">
              તમે લખેલું સર્ચ પરિણામ દર્શાવતી કોઈ પ્રોડક્ટ ઉપલબ્ધ નથી. કૃપા કરીને બીજું નામ શોધો.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="glass-button text-xs py-2 px-4 rounded-xl font-black text-white"
            >
              તમામ પ્રોડક્ટ્સ જુઓ
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
