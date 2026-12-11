import { BrandPresentation } from '@/features/brand-presentation/BrandPresentation';
import { company } from '@/content/company';
import { heroLines, heroSupport } from '@/content/ar/opening';

export function HeroOpening() {
  return (
    <section id="introduction" className="hero-opening" aria-labelledby="hero-title">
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
          <span>تواصل معنا</span>
          <span aria-hidden="true">←</span>
        </a>
      </div>
      <BrandPresentation />
      <div className="hero-details">
        <p>{heroSupport}.</p>
        <p className="hero-values">
          الثقة <span aria-hidden="true">/</span> العدالة <span aria-hidden="true">/</span> الالتزام
        </p>
      </div>
      <a className="opening-scroll" href="#contact">
        <span>تواصل معنا</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
