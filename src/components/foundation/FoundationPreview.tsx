import { BrandSymbol, BrandWordmark } from '@/components/brand/BrandSymbol';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { arabicIntroduction } from '@/content/ar/home';
import { company } from '@/content/company';

export function FoundationPreview() {
  return (
    <>
      <div className="container foundation-masthead">
        <span>دفتر الهوية البصرية</span>
        <span lang="en" dir="ltr">
          PIONEERS / 02
        </span>
      </div>
      <main id="main-content" tabIndex={-1} className="container">
        <div className="foundation-intro">
          <p className="eyebrow">المرحلة الثانية · معاينة الأسس البصرية</p>
          <h1 className="foundation-title">
            أسس الهوية
            <br />
            البصرية.
          </h1>
          <p className="foundation-description">
            دراسة للخط واللون والمساحة، تنطلق من الهوية الأصلية لرواد القانون والصحة.
          </p>
        </div>
        <section className="identity-study" aria-label="الشعار والرمز الأصلي">
          <div className="symbol-panel">
            <BrandSymbol />
            <p className="symbol-caption">
              الرمز الأصلي
              <br />
              القانون والصحة في تكوين واحد
            </p>
          </div>
          <div className="wordmark-panel">
            <BrandWordmark />
            <p className="section-label">نِسَب الهوية الأصلية، دون إعادة رسم أو تغيير.</p>
          </div>
        </section>
        <section className="foundation-section" aria-labelledby="type-label">
          <div className="section-topline">
            <h2 id="type-label" className="section-label">
              ٠١ / دراسة الخط
            </h2>
            <span lang="en" dir="ltr" className="section-label">
              Type & rhythm
            </span>
          </div>
          <div className="type-study">
            <div>
              <h3 className="type-heading">
                الثقة، العدالة،
                <br />
                الالتزام.
              </h3>
              <p className="type-copy">{arabicIntroduction.value.hero}</p>
              <p className="type-note">تجوال · خط عربي بديل مرخّص للمعاينة</p>
            </div>
            <div lang="en" dir="ltr">
              <h3 className="type-heading">{company.displayName.en}</h3>
              <p className="type-copy">
                A study of proportion, clarity and space. Original identity, considered typography.
              </p>
              <p className="type-note">Manrope · Regular / Bold</p>
            </div>
          </div>
        </section>
        <section className="foundation-section" aria-labelledby="palette-label">
          <div className="section-topline">
            <h2 id="palette-label" className="section-label">
              ٠٢ / ألوان الهوية
            </h2>
            <span lang="en" dir="ltr" className="section-label">
              Original palette
            </span>
          </div>
          <div className="palette">
            <div className="swatch swatch-forest">
              <span>الأخضر</span>
              <code dir="ltr">#224D3D</code>
            </div>
            <div className="swatch swatch-sand">
              <span>الرملي</span>
              <code dir="ltr">#E3C7A7</code>
            </div>
            <div className="swatch swatch-paper">
              <span>الأبيض الدافئ</span>
              <code dir="ltr">#FFF9F7</code>
            </div>
          </div>
        </section>
      </main>
      <footer className="container foundation-footer">
        <p>معاينة محلية لأسس التصميم · ليست الصفحة الرئيسية النهائية</p>
        <ExternalLink href={company.canonicalOrigin}>الموقع الحالي للشركة</ExternalLink>
      </footer>
    </>
  );
}
