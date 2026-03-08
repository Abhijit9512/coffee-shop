import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const [ordersResult, productsResult, revenueResult] = await Promise.all([
      supabase.from('orders').select('id', { count: 'exact' }),
      supabase.from('products').select('id', { count: 'exact' }),
      supabase.from('orders').select('total_price')
    ]);
    
    const totalOrders = ordersResult.count || 0;
    const totalProducts = productsResult.count || 0;
    const totalRevenue = revenueResult.data?.reduce((sum, o) => sum + parseFloat(String(o.total_price || 0)), 0) || 0;
    
    // Get popular products
    const { data: orderItems } = await supabase
      .from('order_items')
      .select('product_id, quantity, products(name, image_url)');
    
    const productSales = {};
    orderItems?.forEach(item => {
      if (!productSales[item.product_id]) {
        productSales[item.product_id] = { 
          name: item.products?.name || 'Unknown', 
          image_url: item.products?.image_url || '', 
          totalSold: 0 
        };
      }
      productSales[item.product_id].totalSold += item.quantity;
    });
    
    const popularProducts = Object.values(productSales)
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, 5);
    
    // Recent orders
    const { data: recentOrders } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);
    
    const serializedOrders = recentOrders?.map(order => ({
      ...order,
      total_price: parseFloat(String(order.total_price || 0)),
      discount: parseFloat(String(order.discount || 0))
    })) || [];
    
    res.status(200).json({
      totalOrders,
      totalProducts,
      totalRevenue,
      popularProducts,
      recentOrders: serializedOrders
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: err.message });
  }
}
