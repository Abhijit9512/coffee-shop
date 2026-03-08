import { useState, useEffect } from 'react';

export interface Review {
  id: number;
  user_id: number | null;
  product_id: number;
  rating: number;
  comment: string;
  customer_name: string | null;
  created_at: string;
}

export function useReviews(productId?: number) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const params = productId ? `?product_id=${productId}` : '';
        const res = await fetch(`/api/reviews${params}`);
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [productId]);

  const addReview = async (review: { product_id: number; rating: number; comment: string; customer_name: string }) => {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(review)
    });
    if (!res.ok) throw new Error('Failed to add review');
    const data = await res.json();
    setReviews(prev => [data, ...prev]);
    return data;
  };

  return { reviews, loading, error, addReview };
}