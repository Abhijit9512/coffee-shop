import crypto from 'crypto';
import supabase from '../_supabase.js';

function hashPassword(password) {
  const salt = crypto.randomBytes(32);
  const key = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha256');
  return salt.toString('hex') + ':' + key.toString('hex');
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password, name } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    const { data: existing } = await supabase
      .from('auth_users')
      .select('id')
      .eq('email', email)
      .single();
    
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    const hashedPassword = hashPassword(password);
    const { data: user, error } = await supabase
      .from('auth_users')
      .insert({ email, password_hash: hashedPassword })
      .select('id, email, created_at')
      .single();
    
    if (error) throw error;
    
    const token = generateToken();
    await supabase
      .from('auth_sessions')
      .insert({ 
        id: token, 
        user_id: user.id, 
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() 
      });
    
    res.status(201).json({ user: { ...user, name }, token });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: err.message });
  }
}