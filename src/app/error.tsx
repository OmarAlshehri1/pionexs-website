'use client';
import { usePathname } from 'next/navigation';
import { ErrorRecovery } from '@/components/layout/ErrorRecovery';
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const locale = usePathname()?.startsWith('/en') ? 'en' : 'ar';
  return <ErrorRecovery retry={retry} locale={locale} />;
}
