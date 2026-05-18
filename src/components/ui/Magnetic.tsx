import { type MouseEvent, type ReactNode, useRef } from 'react';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 18, className = '' }: MagneticProps) {
  const wrap = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  const onMove = (e: MouseEvent<HTMLSpanElement>) => {
    if (!wrap.current || !inner.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    wrap.current.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
    inner.current.style.transform = `translate(${x / (strength * 2.5)}px, ${y / (strength * 2.5)}px)`;
  };

  const onLeave = () => {
    if (!wrap.current || !inner.current) return;
    wrap.current.style.transform = '';
    inner.current.style.transform = '';
  };

  return (
    <span
      ref={wrap}
      className={`mag-btn inline-block ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span ref={inner} className="mag-inner">
        {children}
      </span>
    </span>
  );
}
