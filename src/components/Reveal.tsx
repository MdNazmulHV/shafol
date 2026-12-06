import { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
  clip?: boolean;
};

// Headings and content must ALWAYS be visible on first load.
// This component intentionally renders children as plain visible text —
// no opacity-0, no clip-path, no observer-dependent reveal.
export default function Reveal({
  children,
  className = '',
}: RevealProps) {
  return <div className={className}>{children}</div>;
}
