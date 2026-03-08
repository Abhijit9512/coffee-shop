import supabase from './_supabase.js';

function serializeOrder(order) {
  if (!order) return order;
  return {
    ...order,
    total_price: parseFloat(String(order.total_price || 0)),
    discount: parseFloat(String(order.discount || 0)),
    order_items: order.order_items?.map(item => ({
      ...item,
      price: parseFloat(String(item.price || 0)),
      products: item.products ? {
        ...item.products,
        price: parseFloat(String(item.products.price || 0))
      } : null
    })) || []
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { id, user_id, status } = req.query;
      let query = supabase.from('orders').select('*, order_items(*, products(name, image_url, price))');
      
      if (id) {
        const { data, error } = await query.eq('id', id).single();
        if (error) throw error;
        return res.status(200).json(serializeOrder(data));
      }
      
      if (user_id) {
        query = query.eq('user_id', user_id);
      }
      
      if (status) {
        query = query.eq('order_status', status);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data.map(serializeOrder));
    }
    
    if (req.method === 'POST') {
      const { user_id, customer_name, phone, address, payment_method, items, coupon_code, discount, total_price } = req.body;
      
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({ 
          user_id, 
          customer_name, 
          phone, 
          address, 
          payment_method, 
          total_price,
          coupon_code,
          discount: discount || 0,
          order_status: 'pending'
        })
        .select()
        .single();
      
      if (orderError) throw orderError;
      
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));
      
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);
      
      if (itemsError) throw itemsError;
      
      return res.status(201).json(serializeOrder(order));
    }
    
    if (req.method === 'PUT') {
      const { id, order_status } = req.body;
      const { data, error } = await supabase
        .from('orders')
        .update({ order_status })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(serializeOrder(data));
    }
    
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
