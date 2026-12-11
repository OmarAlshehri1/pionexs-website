import { PageShell, PageOpening } from './PageShell';
import { secondary } from '@/content/ar/pages';
import { arabicIntroduction } from '@/content/ar/home';
export function AboutPage() {
  const data = secondary.about;
  return (
    <PageShell page="about">
      <PageOpening number="02" title="نبذة عنا" lead={data.lead} />
      <section
        id="profile"
        className="page-section about-profile"
        tabIndex={-1}
        aria-labelledby="profile-title"
        data-motion-section
      >
        <h2 id="profile-title" data-motion-item="heading">
          نبذة عنا
        </h2>
        <div className="profile-composition">
          <div className="page-prose">
            {data.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="about-values">
            {arabicIntroduction.value.values.map((value) => (
              <li key={value} data-motion-item="value">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        id="founders"
        className="page-section founders-section"
        tabIndex={-1}
        aria-labelledby="founders-title"
        data-motion-section
      >
        <h2 id="founders-title" data-motion-item="heading">
          الشركاء المؤسسون
        </h2>
        {data.partners.map((person, index) => (
          <article className="founder-profile" key={person.name}>
            <div>
              <span className="profile-index" aria-hidden="true">
                0{index + 1}
              </span>
              <p className="profile-role">{person.role}</p>
              <h3>{person.name}</h3>
            </div>
            <p>{person.bio}</p>
          </article>
        ))}
      </section>
      <section
        id="team"
        className="page-section team-section"
        tabIndex={-1}
        aria-labelledby="team-title"
        data-motion-section
      >
        <h2 id="team-title" data-motion-item="heading">
          فريق العمل
        </h2>
        <p className="page-prose">{data.team}</p>
      </section>
      <section
        id="alliances"
        className="page-section alliances-section"
        tabIndex={-1}
        aria-labelledby="alliances-title"
        data-motion-section
      >
        <h2 id="alliances-title" data-motion-item="heading">
          شركاء النجاح
        </h2>
        <p className="page-prose">{data.alliances}</p>
      </section>
    </PageShell>
  );
}
