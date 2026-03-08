import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizeClasses[size]} bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center`}
      >
        <Coffee className="w-1/2 h-1/2 text-white" />
      </motion.div>
      {text && (
        <p className="text-amber-400 text-sm animate-pulse">{text}</p>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen bg-amber-950 flex items-center justify-center">
      <LoadingSpinner size="lg" text="Brewing something special..." />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-amber-950/50 rounded-2xl overflow-hidden border border-amber-800/50 animate-pulse">
      <div className="aspect-square bg-amber-900/50" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-amber-900/50 rounded w-1/4" />
        <div className="h-6 bg-amber-900/50 rounded w-3/4" />
        <div className="h-4 bg-amber-900/50 rounded w-full" />
        <div className="h-8 bg-amber-900/50 rounded w-1/3" />
      </div>
    </div>
  );
}
