import { type ElementType, type ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}

export function Reveal({ children, delay = 0, className = '', as: As = 'div' }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <As
      ref={ref}
      style={{ transitionDelay: seen ? `${delay}ms` : '0ms' }}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
    >
      {children}
    </As>
  );
}
