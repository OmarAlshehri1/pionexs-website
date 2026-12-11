import { notFound } from 'next/navigation';
import { LegalPage } from '@/sections/pages/LegalPage';
import { pageMetadata } from '@/lib/seo/metadata';
function documentId(value: string) {
  let slug: string;
  try {
    slug = decodeURIComponent(value).normalize('NFC');
  } catch {
    return undefined;
  }
  return slug === '1الشروط-والأحكام' ? 'terms' : slug === '1سياسة-الخصوصية' ? 'privacy' : undefined;
}
export async function generateMetadata({ params }: { params: Promise<{ document: string }> }) {
  const id = documentId((await params).document);
  return id ? pageMetadata(id) : { title: 'الصفحة غير موجودة | رواد القانون والصحة' };
}
export default async function Page({ params }: { params: Promise<{ document: string }> }) {
  const id = documentId((await params).document);
  if (!id) notFound();
  return <LegalPage document={id} />;
}
