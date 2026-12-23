"use client";

import React, { useEffect, useRef, type ReactNode } from 'react';
import styles from './spotlight-card.module.css';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 }
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96'
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);
  const rimRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const light = lightRef.current;
    const rim = rimRef.current;
    if (!card || !light || !rim) return;

    const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0, y = 0;
    // Share one geometry read between the two lights. Only the active card moves.
    const syncPointer = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = card.getBoundingClientRect();
        const transform = `translate3d(${Math.round(x - rect.left)}px,${Math.round(y - rect.top)}px,0)`;
        light.style.transform = transform;
        rim.style.transform = transform;
      });
    };
    const cancel = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    card.addEventListener('pointermove', syncPointer, {passive: true});
    card.addEventListener('pointerleave', cancel);
    card.addEventListener('pointercancel', cancel);
    return () => {
      cancel();
      card.removeEventListener('pointermove', syncPointer);
      card.removeEventListener('pointerleave', cancel);
      card.removeEventListener('pointercancel', cancel);
    };
  }, []);

  const { base, spread } = glowColorMap[glowColor];
  const style: React.CSSProperties & Record<`--${string}`, string | number> = {
    '--base': base,
    '--spread': spread,
    width,
    height,
  };

  return (
    <div ref={cardRef} data-glow style={style}
      className={`${customSize ? '' : sizeMap[size] + ' aspect-[3/4]'} ${styles.card}
        rounded-2xl relative grid grid-rows-[1fr_auto] p-4 gap-4 ${className}`}>
      <span className={styles.surface} aria-hidden><span ref={lightRef}/></span>
      <span className={styles.rim} aria-hidden><span ref={rimRef}/></span>
      {children}
    </div>
  );
};

export { GlowCard }
