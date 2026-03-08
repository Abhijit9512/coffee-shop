import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { product_id } = req.query;
      let query = supabase.from('reviews').select('*');
      
      if (product_id) {
        query = query.eq('product_id', product_id);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data);
    }
    
    if (req.method === 'POST') {
      const { user_id, product_id, rating, comment, customer_name } = req.body;
      const { data, error } = await supabase
        .from('reviews')
        .insert({ user_id, product_id, rating, comment, customer_name })
        .select()
        .single();
      if (error) throw error;
      
      // Update product rating
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('product_id', product_id);
      
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      await supabase
        .from('products')
        .update({ rating: avgRating.toFixed(1), review_count: reviews.length })
        .eq('id', product_id);
      
      return res.status(201).json(data);
    }
    
    if (req.method === 'DELETE') {
      const { id } = req.body;
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}