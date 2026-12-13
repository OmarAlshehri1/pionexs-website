import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { SculptureSlot } from './SculptureSlot';
import { company } from '@/content/company';
import { localizedContent } from '@/content/localized';

export async function HeroOpening() {
  const locale = await requestLocale();
  const t = labels(locale);
  const { heroLines, heroSupport, home } = localizedContent(locale);
  return (
    <section id="introduction" className="hero-opening" aria-labelledby="hero-title" tabIndex={-1}>
      <picture className="hero-photograph" aria-hidden="true">
        <source media="(max-width: 767px)" srcSet="/media/hero-mobile.webp" />
        <source media="(max-width: 1280px)" srcSet="/media/hero-1280.webp" />
        {/* Pre-encoded responsive assets avoid an optimizer-generated inline style under strict CSP. */}
        <img
          src="/media/hero-1920.webp"
          alt=""
          width={1920}
          height={480}
          fetchPriority="high"
          loading="eager"
        />
      </picture>
      <div className="hero-title-group">
        <h1 id="hero-title" className="hero-title">
          {heroLines.map((line, index) => (
            <span className={`hero-line hero-line-${index + 1}`} key={line}>
              {line}
              {index < heroLines.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <a className="hero-contact-link" href={company.contacts.phone.href}>
          <span>{t.contact}</span>
          <span aria-hidden="true">←</span>
        </a>
      </div>
      <SculptureSlot chapter="introduction" />
      <div className="hero-details">
        <p>{heroSupport}</p>
        <p className="hero-values">
          {home.values.map((value, i) => (
            <span key={value}>
              {i > 0 && <span aria-hidden="true"> / </span>}
              {value}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
