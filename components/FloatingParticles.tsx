'use client';

import { useMemo } from 'react';
import { seededUnit } from '@/lib/particles';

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

const VARIANT_OFFSET: Record<Variant, number> = {
  'petal-marigold': 100,
  'petal-rose': 200,
  leaf: 300,
  glitter: 400,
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
    const base = VARIANT_OFFSET[variant];
    return Array.from({ length: count }).map((_, i) => {
      const s = base + i * 7;
      const size = shape.size[0] + seededUnit(s + 1) * (shape.size[1] - shape.size[0]);
      return {
        id: i,
        left: seededUnit(s + 2) * 100,
        size,
        duration: 6 + seededUnit(s + 3) * 8,
        delay: seededUnit(s + 4) * 8,
        opacity: variant === 'glitter' ? 0.6 + seededUnit(s + 5) * 0.4 : 0.7 + seededUnit(s + 5) * 0.3,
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
