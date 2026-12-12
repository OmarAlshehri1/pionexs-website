'use client';
import { ErrorRecovery } from '@/components/layout/ErrorRecovery';
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorRecovery retry={retry} />;
}
