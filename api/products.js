import supabase from './_supabase.js';

function serializeProduct(product) {
  if (!product) return product;
  return {
    ...product,
    price: parseFloat(String(product.price)),
    rating: parseFloat(String(product.rating || 4.5))
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { category, featured, search, id } = req.query;
      let query = supabase.from('products').select('*');
      
      if (id) {
        const { data, error } = await query.eq('id', id).single();
        if (error) throw error;
        return res.status(200).json(serializeProduct(data));
      }
      
      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      
      if (featured === 'true') {
        query = query.eq('is_featured', true);
      }
      
      if (search) {
        query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
      }
      
      const { data, error } = await query.order('id', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data.map(serializeProduct));
    }
    
    if (req.method === 'POST') {
      const { name, description, price, category, image_url, ingredients, rating, is_featured } = req.body;
      const { data, error } = await supabase
        .from('products')
        .insert({ name, description, price, category, image_url, ingredients, rating: rating || 4.5, is_featured: is_featured || false })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(serializeProduct(data));
    }
    
    if (req.method === 'PUT') {
      const { id, ...updates } = req.body;
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(serializeProduct(data));
    }
    
    if (req.method === 'DELETE') {
      const { id } = req.body;
      const { error } = await supabase
        .from('products')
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
