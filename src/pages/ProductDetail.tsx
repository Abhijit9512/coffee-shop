import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Minus, Plus, ShoppingBag, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { useProduct, useProducts } from '../hooks/useProducts';
import { useReviews } from '../hooks/useReviews';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { product, loading } = useProduct(id ? parseInt(id) : null);
  const { products: relatedProducts } = useProducts({ category: product?.category });
  const { reviews, addReview } = useReviews(id ? parseInt(id) : undefined);
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '', customer_name: '' });

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: product.id,
          name: product.name,
          price: parseFloat(String(product.price)),
          image_url: product.image_url
        });
      }
      showToast(`Added ${quantity} ${product.name} to cart!`, 'success');
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    try {
      await addReview({
        product_id: product.id,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
        customer_name: reviewForm.customer_name
      });
      showToast('Review submitted successfully!', 'success');
      setShowReviewModal(false);
      setReviewForm({ rating: 5, comment: '', customer_name: '' });
    } catch {
      showToast('Failed to submit review', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-amber-950 flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" text="Loading product..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-amber-950 flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="text-6xl mb-4">☕</div>
          <h2 className="text-2xl text-amber-100 mb-2">Product not found</h2>
          <Link to="/menu" className="text-amber-400 hover:text-amber-300">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const filteredRelated = relatedProducts.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Menu
        </Link>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-amber-900/30">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute top-4 left-4 px-4 py-2 bg-amber-600/90 text-white font-medium rounded-full">
              {product.category}
            </span>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-amber-100 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-amber-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-amber-400">{product.rating}</span>
              <span className="text-amber-500">({product.review_count} reviews)</span>
            </div>

            {/* Price */}
            <div className="text-4xl font-bold text-amber-400 mb-6">
              ${parseFloat(String(product.price)).toFixed(2)}
            </div>

            {/* Description */}
            <p className="text-amber-300/80 text-lg mb-6">
              {product.description}
            </p>

            {/* Ingredients */}
            {product.ingredients && (
              <div className="mb-6">
                <h3 className="text-amber-100 font-semibold mb-2">Ingredients</h3>
                <p className="text-amber-400/80">{product.ingredients}</p>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-amber-100">Quantity:</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center text-amber-200 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-amber-100 text-xl font-medium w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center text-amber-200 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart - ${(parseFloat(String(product.price)) * quantity).toFixed(2)}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-amber-900/50 border border-amber-700 rounded-xl flex items-center justify-center text-amber-400 hover:bg-amber-800/50 transition-colors"
              >
                <Heart className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-amber-900/50 border border-amber-700 rounded-xl flex items-center justify-center text-amber-400 hover:bg-amber-800/50 transition-colors"
              >
                <Share2 className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Write Review */}
            <button
              onClick={() => setShowReviewModal(true)}
              className="text-amber-400 hover:text-amber-300 text-sm"
            >
              Write a review
            </button>
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-amber-100 mb-6">Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-amber-400">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map(review => (
                <div key={review.id} className="bg-amber-900/30 border border-amber-800/50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-amber-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-amber-500 text-sm">
                      {new Date(review.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-amber-200 mb-2">{review.comment}</p>
                  <p className="text-amber-400 text-sm">- {review.customer_name || 'Anonymous'}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {filteredRelated.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-amber-100 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredRelated.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Write a Review"
      >
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div>
            <label className="block text-amber-100 mb-2">Your Name</label>
            <input
              type="text"
              value={reviewForm.customer_name}
              onChange={(e) => setReviewForm({ ...reviewForm, customer_name: e.target.value })}
              required
              className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-amber-100 mb-2">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(rating => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setReviewForm({ ...reviewForm, rating })}
                >
                  <Star
                    className={`w-8 h-8 ${
                      rating <= reviewForm.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-amber-700'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-amber-100 mb-2">Your Review</label>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500 resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-lg transition-colors"
          >
            Submit Review
          </button>
        </form>
      </Modal>
    </div>
  );
}