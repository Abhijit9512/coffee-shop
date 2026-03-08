import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { CardSkeleton } from '../components/LoadingSpinner';

const categories = ['All', 'Hot Coffee', 'Cold Coffee', 'Espresso', 'Desserts', 'Snacks'];
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $4', min: 0, max: 4 },
  { label: '$4 - $5', min: 4, max: 5 },
  { label: '$5 - $6', min: 5, max: 6 },
  { label: 'Over $6', min: 6, max: Infinity }
];

export default function Menu() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(priceRanges[0]);
  const [showFilters, setShowFilters] = useState(false);
  
  const { products, loading } = useProducts({ category, search });

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const price = parseFloat(String(p.price));
      return price >= priceRange.min && price < priceRange.max;
    });
  }, [products, priceRange]);

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      {/* Hero */}
      <div className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920"
            alt="Coffee"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-950 via-amber-950/90 to-amber-950" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-amber-100 mb-4"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-amber-300/80 text-lg"
          >
            Explore our handcrafted beverages and delicious treats
          </motion.p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-8">
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search menu..."
              className="w-full pl-12 pr-4 py-3 bg-amber-900/50 border border-amber-800 rounded-xl text-amber-100 placeholder-amber-500 focus:outline-none focus:border-amber-600"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500 hover:text-amber-400"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-900/50 text-amber-300 hover:bg-amber-800/50 border border-amber-700'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Price Filter */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-xl text-amber-300 hover:bg-amber-800/50"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </motion.button>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-4 bg-amber-900/30 border border-amber-800 rounded-xl"
          >
            <h3 className="text-amber-100 font-medium mb-3">Price Range</h3>
            <div className="flex flex-wrap gap-2">
              {priceRanges.map(range => (
                <button
                  key={range.label}
                  onClick={() => setPriceRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    priceRange.label === range.label
                      ? 'bg-amber-500 text-white'
                      : 'bg-amber-800/50 text-amber-300 hover:bg-amber-700/50'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results Count */}
        <div className="text-amber-400 text-sm mb-6">
          Showing {filteredProducts.length} items
          {category !== 'All' && ` in ${category}`}
          {search && ` matching "${search}"`}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">☕</div>
            <h3 className="text-xl text-amber-100 mb-2">No items found</h3>
            <p className="text-amber-400">Try adjusting your filters or search</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}