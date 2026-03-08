import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Plus, Heart } from 'lucide-react';
import type { Product } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(String(product.price)),
      image_url: product.image_url
    });
    showToast(`${product.name} added to cart!`, 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group bg-amber-950/50 rounded-2xl overflow-hidden border border-amber-800/50 hover:border-amber-600/50 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {/* Category Badge */}
          <span className="absolute top-3 left-3 px-3 py-1 bg-amber-600/90 text-white text-xs font-medium rounded-full">
            {product.category}
          </span>
          
          {/* Favorite Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className="w-4 h-4 text-amber-600" />
          </motion.button>
          
          {/* Quick Add Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Add
          </motion.button>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-amber-700'
                }`}
              />
            ))}
            <span className="text-xs text-amber-400 ml-1">({product.review_count})</span>
          </div>
          
          <h3 className="text-amber-100 font-semibold text-lg mb-1 group-hover:text-amber-300 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-amber-300/60 text-sm line-clamp-2 mb-3">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-amber-400">
              ${parseFloat(String(product.price)).toFixed(2)}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
