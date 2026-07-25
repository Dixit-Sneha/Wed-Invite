'use client';

import { useMemo } from 'react';

type Variant = 'petal-marigold' | 'petal-rose' | 'leaf' | 'glitter';

const SHAPES: Record<Variant, { render: () => React.ReactNode; size: [number, number] }> = {
  'petal-marigold': {
    size: [10, 18],
    render: () => (
      <svg viewBox="0 0 20 20" fill="#E9A93B">
        <ellipse cx="10" cy="10" rx="6" ry="9" />
      </svg>
    ),
  },
  'petal-rose': {
    size: [10, 18],
    render: () => (
      <svg viewBox="0 0 20 20" fill="#D9A79E">
        <ellipse cx="10" cy="10" rx="6" ry="9" />
      </svg>
    ),
  },
  leaf: {
    size: [12, 20],
    render: () => (
      <svg viewBox="0 0 20 20" fill="#8E9B6E">
        <path d="M10 0 C16 4 18 12 10 20 C2 12 4 4 10 0 Z" />
      </svg>
    ),
  },
  glitter: {
    size: [3, 6],
    render: () => <div className="w-full h-full rounded-full bg-white" />,
  },
};

export default function FloatingParticles({
  variant,
  count = 18,
}: {
  variant: Variant;
  count?: number;
}) {
  const pieces = useMemo(() => {
    const shape = SHAPES[variant];
    return Array.from({ length: count }).map((_, i) => {
      const size = shape.size[0] + Math.random() * (shape.size[1] - shape.size[0]);
      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration: 6 + Math.random() * 8,
        delay: Math.random() * 8,
        opacity: variant === 'glitter' ? 0.6 + Math.random() * 0.4 : 0.7 + Math.random() * 0.3,
      };
    });
  }, [variant, count]);

  const shape = SHAPES[variant];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="falling-piece animate-floatDown"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        >
          {shape.render()}
        </div>
      ))}
    </div>
  );
}
