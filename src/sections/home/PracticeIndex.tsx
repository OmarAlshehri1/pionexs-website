import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { localizedContent } from '@/content/localized';
import { navigationHref } from '@/config/routes';

export async function PracticeIndex({
  destination,
  namespace = 'home',
}: {
  destination?: string;
  namespace?: 'home' | 'services';
}) {
  const locale = await requestLocale();
  const t = labels(locale);
  const areas = localizedContent(locale).areas;
  const target = destination ?? navigationHref('services', locale);
  const Heading = namespace === 'services' ? 'h2' : 'h3';
  return (
    <fieldset className="practice-index">
      <legend className="visually-hidden">{t.practices}</legend>
      <div className="practice-choices">
        {areas.map((area, index) => (
          <div className="practice-option" key={area.id}>
            <input
              type="radio"
              name={`practice-explorer-${namespace}`}
              id={`choose-${namespace}-${area.id}`}
              value={index}
              defaultChecked={index === 0}
            />
            <label htmlFor={`choose-${namespace}-${area.id}`}>
              <span className="practice-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{area.title}</span>
              <span aria-hidden="true">←</span>
            </label>
          </div>
        ))}
      </div>
      <div className="practice-details">
        {areas.map((area, index) => (
          <article
            className="practice-panel"
            data-practice={index}
            key={area.id}
            aria-labelledby={`practice-${namespace}-${area.id}-title`}
          >
            <span className="practice-position" aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / 06
            </span>
            <Heading className="practice-panel-title" id={`practice-${namespace}-${area.id}-title`}>
              {area.title}
            </Heading>
            <p id={`practice-${namespace}-${area.id}-description`}>{area.description}</p>
            <a className="practice-entry" href={`${target}#${area.id}`}>
              <span>{t.more}</span>
              <span aria-hidden="true">↖</span>
            </a>
          </article>
        ))}
      </div>
    </fieldset>
  );
}
