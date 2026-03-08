import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ShoppingBag, Clock, CheckCircle, Package, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../hooks/useOrders';
import LoadingSpinner from '../components/LoadingSpinner';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  confirmed: 'bg-blue-500/20 text-blue-400',
  preparing: 'bg-orange-500/20 text-orange-400',
  ready: 'bg-green-500/20 text-green-400',
  delivered: 'bg-green-600/20 text-green-500',
  cancelled: 'bg-red-500/20 text-red-400'
};

const statusIcons: Record<string, React.ElementType> = {
  pending: Clock,
  confirmed: CheckCircle,
  preparing: Package,
  ready: CheckCircle,
  delivered: Truck,
  cancelled: Clock
};

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const { orders, loading: ordersLoading, refetch } = useOrders(user?.id);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user?.id) {
      refetch();
    }
  }, [user?.id, refetch]);

  if (authLoading || ordersLoading) {
    return (
      <div className="min-h-screen bg-amber-950 flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-100">My Dashboard</h1>
            <p className="text-amber-400">Welcome back, {user?.email}</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-900/30 border border-amber-800/50 rounded-xl">
            <User className="w-5 h-5 text-amber-400" />
            <span className="text-amber-100">{user?.email}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-600/20 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <p className="text-amber-400 text-sm">Total Orders</p>
                <p className="text-2xl font-bold text-amber-100">{orders.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-amber-400 text-sm">Completed</p>
                <p className="text-2xl font-bold text-amber-100">
                  {orders.filter(o => o.order_status === 'delivered').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-600/20 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <p className="text-amber-400 text-sm">Pending</p>
                <p className="text-2xl font-bold text-amber-100">
                  {orders.filter(o => o.order_status === 'pending').length}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Orders */}
        <div>
          <h2 className="text-2xl font-bold text-amber-100 mb-6">Order History</h2>
          
          {orders.length === 0 ? (
            <div className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-12 text-center">
              <ShoppingBag className="w-16 h-16 text-amber-400 mx-auto mb-4" />
              <h3 className="text-xl text-amber-100 mb-2">No orders yet</h3>
              <p className="text-amber-400 mb-6">Start your coffee journey today!</p>
              <Link
                to="/menu"
                className="inline-block px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl transition-colors"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, index) => {
                const StatusIcon = statusIcons[order.order_status] || Clock;
                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-amber-100 font-semibold">Order #{order.id}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${statusColors[order.order_status]}`}>
                          <StatusIcon className="w-4 h-4" />
                          {order.order_status}
                        </span>
                      </div>
                      <span className="text-amber-400 text-sm">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <div className="flex gap-2 overflow-x-auto pb-2">
                          {order.order_items?.map(item => (
                            <img
                              key={item.id}
                              src={item.products?.image_url || '/placeholder.jpg'}
                              alt={item.products?.name || 'Product'}
                              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                            />
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-400 text-sm">
                          {order.order_items?.length || 0} item(s)
                        </p>
                        <p className="text-xl font-bold text-amber-100">
                          ${parseFloat(String(order.total_price)).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
