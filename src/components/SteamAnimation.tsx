import { motion } from 'framer-motion';

export default function SteamAnimation() {
  return (
    <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-2">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.6, 0],
            y: -20,
            scale: 1,
            x: (i - 1) * 5
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.4,
            ease: 'easeOut'
          }}
          className="w-4 h-8 bg-gradient-to-t from-white/20 to-transparent rounded-full blur-sm"
        />
      ))}
    </div>
  );
}

export function CoffeeCupIcon({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          d="M20 30 L20 80 Q20 90 30 90 L70 90 Q80 90 80 80 L80 30 Z"
          fill="currentColor"
          className="text-amber-800"
        />
        <path
          d="M80 40 Q95 40 95 55 Q95 70 80 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-amber-700"
        />
        <ellipse cx="50" cy="30" rx="30" ry="8" fill="currentColor" className="text-amber-900" />
        <ellipse cx="50" cy="32" rx="25" ry="6" fill="currentColor" className="text-amber-600 opacity-50" />
      </svg>
      <SteamAnimation />
    </div>
  );
}
