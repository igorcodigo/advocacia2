import type { ReactNode } from 'react';

export function Contido({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 ${className}`}>{children}</div>;
}
