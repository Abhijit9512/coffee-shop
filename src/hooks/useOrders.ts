import { useState, useEffect, useCallback } from 'react';

interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
  products: {
    name: string;
    image_url: string;
    price: number;
  };
}

export interface Order {
  id: number;
  user_id: number | null;
  customer_name: string;
  phone: string;
  address: string;
  payment_method: string;
  total_price: number;
  order_status: string;
  coupon_code: string | null;
  discount: number;
  created_at: string;
  order_items: OrderItem[];
}

export function useOrders(userId?: number) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = userId ? `?user_id=${userId}` : '';
      const res = await fetch(`/api/orders${params}`);
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { orders, loading, error, refetch: fetchOrders };
}

export function useOrder(id: number | null) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setOrder(null);
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/orders?id=${id}`);
        if (!res.ok) throw new Error('Failed to fetch order');
        const data = await res.json();
        setOrder(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  return { order, loading, error };
}
