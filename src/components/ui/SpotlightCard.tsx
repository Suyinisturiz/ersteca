import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: 'petrol' | 'signal';
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accentColor = 'petrol',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const glowRgba =
    accentColor === 'signal'
      ? 'rgba(224, 79, 38, 0.14)'
      : 'rgba(45, 106, 104, 0.22)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-anthracite-border bg-anthracite-surface/90 transition-colors duration-300 hover:border-petrol/60 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, ${glowRgba}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
