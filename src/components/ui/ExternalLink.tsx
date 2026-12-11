import type { ReactNode } from 'react';
import { safeExternalUrl } from '@/lib/external-url';

export function ExternalLink({
  href,
  children,
  newTab = false,
}: {
  href: string;
  children: ReactNode;
  newTab?: boolean;
}) {
  return (
    <a
      className="text-link"
      href={safeExternalUrl(href)}
      rel="noopener noreferrer"
      target={newTab ? '_blank' : undefined}
    >
      {children}
    </a>
  );
}
