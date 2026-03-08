import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingBag, DollarSign, TrendingUp,
  Plus, Edit, Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

interface Stats {
  totalOrders: number;
  totalProducts: number;
  totalRevenue: number;
  popularProducts: Array<{ name: string; image_url: string; totalSold: number }>;
  recentOrders: Array<any>;
}

const statusOptions = ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  preparing: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  ready: 'bg-green-500/20 text-green-400 border-green-500/30',
  delivered: 'bg-green-600/20 text-green-500 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30'
};

export default function Admin() {
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  
  const [stats, setStats] = useState<Stats | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Hot Coffee',
    image_url: '',
    ingredients: ''
  });

  useEffect(() => {
    if (!authLoading && (!user || user.email !== 'admin@brewandbean.com')) {
      navigate('/');
    }
  }, [user, authLoading, navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, productsRes, ordersRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/products'),
        fetch('/api/orders')
      ]);
      
      const [statsData, productsData, ordersData] = await Promise.all([
        statsRes.json(),
        productsRes.json(),
        ordersRes.json()
      ]);
      
      setStats(statsData);
      setProducts(productsData);
      setOrders(ordersData);
    } catch (err) {
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email === 'admin@brewandbean.com') {
      fetchData();
    }
  }, [user]);

  const handleSaveProduct = async () => {
    try {
      const url = '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';
      const body = editingProduct
        ? { id: editingProduct.id, ...productForm, price: parseFloat(productForm.price) }
        : { ...productForm, price: parseFloat(productForm.price) };
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      
      if (!res.ok) throw new Error('Failed to save product');
      
      showToast(editingProduct ? 'Product updated!' : 'Product added!', 'success');
      setShowProductModal(false);
      setEditingProduct(null);
      setProductForm({ name: '', description: '', price: '', category: 'Hot Coffee', image_url: '', ingredients: '' });
      fetchData();
    } catch {
      showToast('Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const res = await fetch('/api/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      
      if (!res.ok) throw new Error('Failed to delete product');
      
      showToast('Product deleted!', 'success');
      fetchData();
    } catch {
      showToast('Failed to delete product', 'error');
    }
  };

  const handleUpdateOrderStatus = async (id: number, status: string) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, order_status: status })
      });
      
      if (!res.ok) throw new Error('Failed to update order');
      
      showToast('Order status updated!', 'success');
      fetchData();
    } catch {
      showToast('Failed to update order', 'error');
    }
  };

  const openEditModal = (product: any) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description || '',
      price: String(product.price),
      category: product.category,
      image_url: product.image_url || '',
      ingredients: product.ingredients || ''
    });
    setShowProductModal(true);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-amber-950 flex items-center justify-center pt-20">
        <LoadingSpinner size="lg" text="Loading admin panel..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-100">Admin Dashboard</h1>
            <p className="text-amber-400">Manage your coffee shop</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'orders', label: 'Orders', icon: ShoppingBag }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-900/50 text-amber-300 hover:bg-amber-800/50 border border-amber-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && stats && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    <p className="text-2xl font-bold text-amber-100">{stats.totalOrders}</p>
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
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-amber-400 text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-amber-100">${stats.totalRevenue.toFixed(2)}</p>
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
                  <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-amber-400 text-sm">Products</p>
                    <p className="text-2xl font-bold text-amber-100">{stats.totalProducts}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-amber-400 text-sm">Avg. Order</p>
                    <p className="text-2xl font-bold text-amber-100">
                      ${stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Popular Products & Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-amber-100 mb-4">Popular Products</h3>
                <div className="space-y-3">
                  {stats.popularProducts.map((product, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="text-amber-100 font-medium">{product.name}</p>
                        <p className="text-amber-400 text-sm">{product.totalSold} sold</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-amber-100 mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {stats.recentOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-amber-100 font-medium">Order #{order.id}</p>
                        <p className="text-amber-400 text-sm">{order.customer_name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-amber-100 font-medium">${parseFloat(String(order.total_price)).toFixed(2)}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.order_status]}`}>
                          {order.order_status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-amber-100">Manage Products</h2>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({ name: '', description: '', price: '', category: 'Hot Coffee', image_url: '', ingredients: '' });
                  setShowProductModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-white font-medium rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {products.map(product => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-900/30 border border-amber-800/50 rounded-xl overflow-hidden"
                >
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-amber-100 font-medium">{product.name}</h3>
                    <p className="text-amber-400 text-sm">{product.category}</p>
                    <p className="text-amber-100 font-bold mt-1">${parseFloat(String(product.price)).toFixed(2)}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => openEditModal(product)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-amber-700/50 hover:bg-amber-600/50 text-amber-200 rounded-lg text-sm transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-xl font-semibold text-amber-100 mb-6">Manage Orders</h2>
            
            <div className="space-y-4">
              {orders.map(order => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-900/30 border border-amber-800/50 rounded-2xl p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-amber-100 font-semibold">Order #{order.id}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[order.order_status]}`}>
                          {order.order_status}
                        </span>
                      </div>
                      <p className="text-amber-400 text-sm mb-2">
                        {order.customer_name} • {order.phone}
                      </p>
                      <p className="text-amber-300/60 text-sm">
                        {order.address}
                      </p>
                      <div className="flex gap-2 mt-3">
                        {order.order_items.map((item: any) => (
                          <img
                            key={item.id}
                            src={item.products.image_url}
                            alt={item.products.name}
                            className="w-12 h-12 object-cover rounded-lg"
                            title={`${item.products.name} x${item.quantity}`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <p className="text-2xl font-bold text-amber-100">
                        ${parseFloat(String(order.total_price)).toFixed(2)}
                      </p>
                      <select
                        value={order.order_status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="px-3 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
                      >
                        {statusOptions.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Modal */}
      <Modal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        size="lg"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleSaveProduct(); }} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-amber-100 mb-2">Name</label>
              <input
                type="text"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                required
                className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-amber-100 mb-2">Category</label>
              <select
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
              >
                {['Hot Coffee', 'Cold Coffee', 'Espresso', 'Desserts', 'Snacks'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-amber-100 mb-2">Description</label>
            <textarea
              value={productForm.description}
              onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500 resize-none"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-amber-100 mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={productForm.price}
                onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                required
                className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-amber-100 mb-2">Image URL</label>
              <input
                type="url"
                value={productForm.image_url}
                onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
                placeholder="https://..."
              />
            </div>
          </div>
          
          <div>
            <label className="block text-amber-100 mb-2">Ingredients</label>
            <input
              type="text"
              value={productForm.ingredients}
              onChange={(e) => setProductForm({ ...productForm, ingredients: e.target.value })}
              className="w-full px-4 py-2 bg-amber-900/50 border border-amber-700 rounded-lg text-amber-100 focus:outline-none focus:border-amber-500"
              placeholder="Comma separated"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowProductModal(false)}
              className="flex-1 py-2 border border-amber-700 text-amber-300 hover:bg-amber-800/50 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-amber-500 hover:bg-amber-400 text-white font-medium rounded-lg transition-colors"
            >
              {editingProduct ? 'Update' : 'Add'} Product
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}