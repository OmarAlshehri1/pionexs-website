import type { ReactNode } from 'react';
import { safeExternalUrl } from '@/lib/external-url';

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={safeExternalUrl(href)} rel="noopener noreferrer">
      {children}
    </a>
  );
}
