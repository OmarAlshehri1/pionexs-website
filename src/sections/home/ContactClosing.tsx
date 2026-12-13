import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { SculptureSlot } from './SculptureSlot';
import { company } from '@/content/company';
import { SectionHeading } from './SectionHeading';

export async function ContactClosing() {
  const locale = await requestLocale();
  const t = labels(locale);
  const content = localizedContent(locale);
  const prefix = t.closingPrefix;
  return (
    <section
      data-motion-section
      id="contact"
      className="homepage-section opening-contact contact-closing"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <SculptureSlot chapter="contact" />
      <div className="chapter-copy chapter-copy-left">
        <SectionHeading section="contact" />
        <div className="closing-copy" data-motion-item="heading">
          <h3>
            <span className="closing-prefix">{prefix}</span>
            <span>{company.displayName[locale]}</span>
          </h3>
          <p>{content.home.closing}</p>
        </div>
        <a data-motion-item="copy" className="contact-number" href={company.contacts.phone.href}>
          <bdi>
            {company.contacts.phone.display.slice(0, 4)}
            <wbr />
            {company.contacts.phone.display.slice(4)}
          </bdi>
          <span aria-hidden="true">↖</span>
        </a>
        <a data-motion-item="copy" className="contact-email" href={company.contacts.email.href}>
          <bdi>{company.contacts.email.address}</bdi>
          <span aria-hidden="true">↖</span>
        </a>
      </div>
    </section>
  );
}
