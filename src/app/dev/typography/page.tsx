import { notFound } from 'next/navigation';
import { company } from '@/content/company';
import { arabicIntroduction } from '@/content/ar/home';

export default function TypographySpecimen() {
  // Compile-time environment guard: unavailable in every production build, even on localhost.
  if (process.env.NODE_ENV !== 'development') notFound();

  return (
    <main id="main-content" tabIndex={-1} className="container foundation-section">
      <p className="eyebrow">عيّنة الخط · للاختبار المحلي فقط</p>
      <h1 className="type-heading">{company.displayName.ar}</h1>
      <div className="specimen-row">
        <h2>الثقة، العدالة، الالتزام</h2>
        <p className="specimen-regular">{arabicIntroduction.value.hero}</p>
        <p>أ إ آ ؤ ئ ة لا لأ لإ · ٠١٢٣٤٥٦٧٨٩ · 0123456789</p>
        <p>
          <bdi>inf@pionexs.com</bdi> · <bdi>0504161167</bdi>
        </p>
      </div>
      <div className="specimen-row" lang="en" dir="ltr">
        <h2>{company.displayName.en}</h2>
        <p>Aa Bb Cc — Proportion, clarity and space.</p>
        <p>
          <strong>Bold 700</strong> / Regular 400 · 0123456789
        </p>
      </div>
      <div className="specimen-row">
        <h2 className="specimen-regular">خط واضح، وإيقاع متوازن.</h2>
        <p className="prose">{arabicIntroduction.value.about}</p>
      </div>
    </main>
  );
}
