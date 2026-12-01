import type { ReactNode } from 'react';

interface Props {
  href: string;
  className?: string;
  label?: string;
  children: ReactNode;
}

export function ExternalLink({ href, className, label, children }: Props) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
