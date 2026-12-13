import { requestLocale } from '@/lib/i18n/request-locale';
import { localizedContent } from '@/content/localized';
import { SourceText } from '@/components/ui/SourceText';
import { PageShell, PageOpening } from './PageShell';
export async function LegalPage({ document }: { document: 'terms' | 'privacy' }) {
  const locale = await requestLocale();
  const content = localizedContent(locale);
  const data = content.secondary.legal[document];
  return (
    <PageShell page={document}>
      <PageOpening profile="legal" number={document === 'terms' ? '05' : '06'} title={data.title} />
      <div className="legal-document">
        <p className="legal-introduction">
          <SourceText>{data.intro}</SourceText>
        </p>
        {data.sections.map((section, index) => (
          <section
            id={section.id}
            key={section.id}
            className="legal-section"
            aria-labelledby={`${section.id}-title`}
            tabIndex={-1}
          >
            <span className="legal-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2 id={`${section.id}-title`}>
                <SourceText>{section.title}</SourceText>
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p}>
                  <SourceText>{p}</SourceText>
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
