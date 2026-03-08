import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, CheckCircle, ArrowLeft, ShoppingBag, MapPin, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  
  const discount = location.state?.discount || 0;
  const couponCode = location.state?.couponCode || '';
  const discountedTotal = total * (1 - discount / 100);

  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    address: '',
    payment_method: 'card'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (items.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }
    
    setLoading(true);

    try {
      const orderData = {
        user_id: user?.id || null,
        customer_name: form.customer_name,
        phone: form.phone,
        address: form.address,
        payment_method: form.payment_method,
        items: items.map(item => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        coupon_code: couponCode || null,
        discount: discount || 0,
        total_price: discountedTotal
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to place order');
      }
      
      const data = await res.json();
      setOrderId(data.id);
      setOrderPlaced(true);
      clearCart();
      showToast('Order placed successfully!', 'success');
    } catch (err) {
      console.error('Order error:', err);
      showToast(err instanceof Error ? err.message : 'Failed to place order. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0D0806] via-[#1A110D] to-[#0D0806] pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-gradient-to-br from-[#2D1F18] to-[#1A110D] border border-amber-800/30 rounded-3xl p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-[#F5E6D8] mb-3">Order Confirmed!</h1>
          <p className="text-[#E8D4C4]/80 mb-2">
            Thank you for your order. We'll start preparing it right away.
          </p>
          <p className="text-amber-400 font-semibold text-lg mb-6">
            Order #{orderId}
          </p>
          <div className="bg-[#1A110D] rounded-xl p-4 mb-6">
            <p className="text-[#E8D4C4]/60 text-sm">
              Estimated delivery time: <span className="text-amber-400 font-medium">20-30 minutes</span>
            </p>
          </div>
          <div className="space-y-3">
            <Link
              to="/menu"
              className="block w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-amber-500/30"
            >
              Continue Shopping
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="block w-full py-4 border border-amber-700/50 text-amber-300 hover:bg-amber-900/30 rounded-xl transition-colors"
              >
                View Order History
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0D0806] via-[#1A110D] to-[#0D0806] pt-20 flex items-center justify-center px-4">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <ShoppingBag className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-3xl text-[#F5E6D8] font-bold mb-3">Your cart is empty</h2>
          <p className="text-[#E8D4C4]/60 mb-6">Add some delicious coffee to get started!</p>
          <Link
            to="/menu"
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0D0806] via-[#1A110D] to-[#0D0806] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Menu
        </Link>

        <h1 className="text-4xl font-bold text-[#F5E6D8] mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Info */}
              <div className="bg-gradient-to-br from-[#2D1F18] to-[#1A110D] border border-amber-800/30 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-[#F5E6D8] mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-500" />
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#E8D4C4] mb-2 text-sm">Full Name</label>
                    <input
                      type="text"
                      value={form.customer_name}
                      onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#0D0806]/50 border border-amber-800/50 rounded-xl text-[#F5E6D8] placeholder-amber-600/50 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-[#E8D4C4] mb-2 text-sm">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#0D0806]/50 border border-amber-800/50 rounded-xl text-[#F5E6D8] placeholder-amber-600/50 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery */}
              <div className="bg-gradient-to-br from-[#2D1F18] to-[#1A110D] border border-amber-800/30 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-[#F5E6D8] mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-500" />
                  Delivery Address
                </h2>
                <div>
                  <label className="block text-[#E8D4C4] mb-2 text-sm">Street Address</label>
                  <textarea
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    required
                    rows={3}
                    className="w-full px-4 py-3 bg-[#0D0806]/50 border border-amber-800/50 rounded-xl text-[#F5E6D8] placeholder-amber-600/50 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    placeholder="123 Coffee Street, Apt 4B, City, State, ZIP"
                  />
                </div>
              </div>

              {/* Payment */}
              <div className="bg-gradient-to-br from-[#2D1F18] to-[#1A110D] border border-amber-800/30 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-[#F5E6D8] mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-500" />
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'card', label: 'Credit Card', icon: CreditCard },
                    { id: 'cash', label: 'Cash', icon: Truck },
                    { id: 'paypal', label: 'PayPal', icon: CreditCard }
                  ].map(method => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setForm({ ...form, payment_method: method.id })}
                      className={`py-4 px-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                        form.payment_method === method.id
                          ? 'bg-gradient-to-br from-amber-600 to-amber-700 border-amber-500 text-white shadow-lg shadow-amber-500/20'
                          : 'bg-[#0D0806]/50 border-amber-800/50 text-amber-300 hover:border-amber-600'
                      }`}
                    >
                      <method.icon className="w-6 h-6" />
                      <span className="text-sm font-medium">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:from-amber-800 disabled:to-amber-900 text-white font-semibold rounded-xl transition-all text-lg shadow-lg shadow-amber-500/30 disabled:shadow-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Place Order - $${discountedTotal.toFixed(2)}`
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-gradient-to-br from-[#2D1F18] to-[#1A110D] border border-amber-800/30 rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-[#F5E6D8] mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=100&q=80';
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#F5E6D8] font-medium truncate">{item.name}</h3>
                      <p className="text-amber-400 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-[#F5E6D8] font-medium whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-amber-800/50 pt-4 space-y-3">
                <div className="flex justify-between text-amber-300/80">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount ({discount}%)</span>
                    <span>-${(total * discount / 100).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-amber-300/80">
                  <span>Delivery</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="flex justify-between text-[#F5E6D8] text-xl font-bold pt-3 border-t border-amber-800/50">
                  <span>Total</span>
                  <span className="text-amber-400">${discountedTotal.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Trust badge */}
              <div className="mt-6 pt-4 border-t border-amber-800/50 flex items-center justify-center gap-2 text-amber-400/60 text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Secure checkout
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
