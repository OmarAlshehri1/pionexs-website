import { readFile, writeFile, mkdir } from 'node:fs/promises';
import ts from 'typescript';
import { format, resolveConfig } from 'prettier';
// Offline review export; the website separately gates draft rendering by environment and approval.
async function content(file, bindings = {}) {
  const source = await readFile(file, 'utf8');
  const code = ts
    .transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    })
    .outputText.replace(/^import .*;\s*$/gm, '');
  return import(
    `data:text/javascript;base64,${Buffer.from(
      `const defineSections = value => value;\n${Object.entries(bindings)
        .map(([key, value]) => `const ${key}=${JSON.stringify(value)};`)
        .join('\n')}\n${code}`,
    ).toString('base64')}`
  );
}
const [ar, en, ha, he, pe] = await Promise.all([
  readFile('src/content/ar/secondary.json', 'utf8').then(JSON.parse),
  readFile('src/content/en/secondary.draft.json', 'utf8').then(JSON.parse),
  content('src/content/ar/home.ts'),
  content('src/content/en/home.draft.ts'),
  content('src/content/en/practice.draft.ts'),
]);
const { ui } = await content('src/content/ui.ts');
const opening = await content('src/content/ar/opening.ts', {
  arabicIntroduction: ha.arabicIntroduction,
});
const { localizedContent } = await content('src/content/localized.ts', {
  arabicIntroduction: ha.arabicIntroduction,
  practiceAreas: ha.practiceAreas,
  homeSections: ha.homeSections,
  publishedStatistics: ha.publishedStatistics,
  homeFooter: ha.homeFooter,
  secondary: ar,
  servicesOrder: ['commercial', 'civil', 'criminal', 'administrative', 'medical', 'personal'],
  ...opening,
  englishIntroductionDraft: he.englishIntroductionDraft,
  englishPracticeDraft: pe.englishPracticeDraft,
  englishSecondary: en,
});
const rendered = localizedContent('en');
const groups = [];
const add = (title, source, rows, legal = false) => groups.push({ title, source, rows, legal });
const home = ha.arabicIntroduction.value,
  draft = he.englishIntroductionDraft.value;
add('Home', 'https://pionexs.com/', [
  ['Rendered hero', home.hero, rendered.heroLines.join(' ')],
  ['Introduction', home.about, draft.about],
  ...home.values.map((v, i) => ['Value', v, draft.values[i]]),
  ['Rationale', home.whyChoose, draft.whyChoose],
  ...ha.publishedStatistics.value.map((s, i) => [
    'Published figure',
    `${s.value} — ${s.label}`,
    `${s.value.replace('سنوات', 'years')} — ${['Legal consultations', 'Successful cases', 'Legal experience'][i]}`,
  ]),
  ...ha.practiceAreas.value.flatMap((a) => {
    const e = pe.englishPracticeDraft.value.find((e) => e.id === a.id);
    return [
      ['Practice title', a.title, e.title],
      ['Practice description', a.description, e.description],
    ];
  }),
  ...home.process.flatMap((s, i) => [
    ['Process title', s.title, draft.process[i].title],
    ['Process description', s.description, draft.process[i].description],
  ]),
  ['Closing heading', ha.homepageClosingTitle, `${ui.en.closingPrefix}PIONEERS law & healthcare`],
  ['Closing', home.closing, draft.closing],
]);
add('About', 'https://pionexs.com/about/', [
  ['Lead', ar.about.lead, en.about.lead],
  ...ar.about.paragraphs.map((p, i) => ['Introduction / approach', p, en.about.paragraphs[i]]),
  ...ar.about.partners.flatMap((p, i) => [
    ['Name — transliteration pending', p.name, en.about.partners[i].name],
    ['Role', p.role, en.about.partners[i].role],
    ['Published biography — confirmation required', p.bio, en.about.partners[i].bio],
  ]),
  ['Team', ar.about.team, en.about.team],
  ['Success partners', ar.about.alliances, en.about.alliances],
]);
add('Services', 'https://pionexs.com/services/', [
  ['Lead', ar.servicesLead, en.servicesLead],
  ...['commercial', 'civil', 'criminal', 'administrative', 'medical', 'personal'].flatMap((id) => {
    const a = ha.practiceAreas.value.find((a) => a.id === id),
      e = pe.englishPracticeDraft.value.find((a) => a.id === id);
    return [
      ['Family', a.servicesTitle, e.servicesTitle],
      ...a.services.map((s, i) => ['Subservice', s, e.services[i]]),
    ];
  }),
]);
add('Contact and shared navigation/footer', 'https://pionexs.com/contact/', [
  ['Company display name', 'رواد القانون والصحة', 'PIONEERS law & healthcare'],
  ['Telephone', '0504161167', '0504161167'],
  ['Email', 'inf@pionexs.com', 'inf@pionexs.com'],
  [
    'Office — pin/address review pending',
    'الطائف — شارع الجيش مقابل الشركة السعودية للكهرباء',
    `${en.contact.city} — ${en.contact.address}`,
  ],
  ...Object.entries(en.navigation).map(([id, value]) => [
    'Navigation',
    {
      home: 'الرئيسية',
      about: 'نبذة عنا',
      services: 'خدماتنا',
      contact: 'تواصل معنا',
      terms: 'الشروط والأحكام',
      privacy: 'سياسة الخصوصية',
    }[id],
    value,
  ]),
  ['Office heading', 'موقعنا', en.contact.office],
  ['Map link', 'الموقع على الخريطة', en.contact.map],
  ['Footer heading', 'أهم الصفحات', en.footer.pages],
  ['Footer heading', 'مجالاتنا', en.footer.practices],
  ['Return', 'العودة إلى البداية', en.footer.return],
  ['Copyright', ha.homeFooter.value.copyright, rendered.footer.copyright],
  ['Approved credit wording', 'تصميم وتطوير VelonWeb', en.footer.credit],
  [
    'Social / map destinations',
    'X / TikTok / https://maps.app.goo.gl/paT2rMYyYnFp9enp6',
    'X / TikTok / https://maps.app.goo.gl/paT2rMYyYnFp9enp6',
  ],
]);
for (const id of ['terms', 'privacy']) {
  const a = ar.legal[id],
    e = en.legal[id];
  if (a.sections.length !== e.sections.length) throw Error('Incomplete legal draft');
  add(
    e.title,
    a.source,
    [
      ['Title', a.title, e.title],
      ['Introduction', a.intro, e.intro],
      ...a.sections.flatMap((s, i) => {
        const t = e.sections[i];
        if (t.id !== s.id || t.paragraphs.length !== s.paragraphs.length)
          throw Error('Legal source/draft mismatch');
        return [
          ['Heading', s.title, t.title],
          ...s.paragraphs.map((p, j) => ['Provision', p, t.paragraphs[j]]),
        ];
      }),
    ],
    true,
  );
}
const arabicMetaTitles = {
  home: 'رواد القانون والصحة | المحاماة والاستشارات القانونية',
  about: 'نبذة عنا | رواد القانون والصحة',
  services: 'خدماتنا | رواد القانون والصحة',
  contact: 'تواصل معنا | رواد القانون والصحة',
  terms: 'الشروط والأحكام | رواد القانون والصحة',
  privacy: 'سياسة الخصوصية | رواد القانون والصحة',
};
const awaitedMetadata = (await content('src/lib/seo/metadata.ts')).pageDescriptions;
add('Page headings and proposed metadata', 'https://pionexs.com/', [
  ...Object.entries(en.metadataTitles).map(([id, value]) => [
    'Proposed metadata title',
    arabicMetaTitles[id],
    value,
  ]),
  ...Object.entries(en.headings).map(([id, value]) => [
    'Page/section heading',
    {
      founders: 'الشركاء المؤسسون',
      team: 'فريق العمل',
      alliances: 'شركاء النجاح',
      about: 'نبذة عنا',
      services: 'خدماتنا',
    }[id],
    value,
  ]),
  ...Object.entries(en.metadata).map(([id, value]) => [
    'Meta description',
    awaitedMetadata[id],
    value.replace(/^Published /, ''),
  ]),
]);
add(
  'Interface and recovery',
  'Localized interface; translation approval pending',
  Object.entries(ui.ar).map(([key, value]) => [key, value, ui.en[key]]),
);
add(
  'Rendered metadata titles',
  'Local/staging metadata; publication approval pending',
  Object.entries(en.metadataTitles).map(([id, title]) => [
    'Title',
    id === 'home'
      ? 'رواد القانون والصحة | المحاماة والاستشارات القانونية'
      : `${ui.ar[id]} | رواد القانون والصحة`,
    title,
  ]),
);
add('Rendered section labels and hero support', 'https://pionexs.com/', [
  ['Hero support', `${opening.heroSupport}.`, rendered.heroSupport],
  ...ha.homeSections.map((section, i) => [
    'Section label',
    section.label,
    rendered.sections[i].label,
  ]),
]);
const md = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const notice =
  'DRAFT — COMPANY/LEGAL TRANSLATIONS REQUIRE OWNER APPROVAL. Prior English display-name/credit wording approval is retained; locale publication remains disabled. Legal translations require specialist review and are not approved legal documents. Published facts/qualifications/statistics are not independently substantiated. Arabic wording remains authoritative for review. English routes and equivalent-page switches are enabled for local/staging review only. Actual production English, public indexing, canonical, sitemap and hreflang publication remain gated.';
let markdown = `# Complete bilingual content review — final corporate refinement\n\n${notice}\n\n${en.reviewNotes.map((n) => `- ${n}`).join('\n')}\n`;
for (const g of groups)
  markdown += `\n## ${g.title}${g.legal ? ' — LEGAL DRAFT' : ''}\n\nSource: ${g.source}\n\n| Item | Arabic source | Proposed English draft |\n| --- | --- | --- |\n${g.rows.map(([label, a, e]) => `| ${md(label)} | ${md(a)} | ${md(e)} |`).join('\n')}\n`;
await writeFile(
  'docs/BILINGUAL_REVIEW.md',
  await format(markdown, {
    ...(await resolveConfig('docs/BILINGUAL_REVIEW.md')),
    parser: 'markdown',
  }),
);
await mkdir('artifacts/final-bilingual/drafts', { recursive: true });
await writeFile(
  'artifacts/final-bilingual/drafts/index.html',
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UNAPPROVED bilingual review</title><style>body{overflow-wrap:anywhere;font:18px/1.9 system-ui;margin:0;background:#fff9f7;color:#224d3d}main{max-width:1400px;margin:auto;padding:32px}h1{font-size:36px}aside{background:#e3c7a7;padding:24px}article{padding:24px 0;border-bottom:1px solid #224d3d}.pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px}small{display:block;margin-top:16px}@media(max-width:700px){.pair{grid-template-columns:1fr}main{padding:20px}}</style><main><h1>Bilingual review · UNAPPROVED DRAFT</h1><aside>${escape(notice)}</aside>${groups.map((g) => `<section><h2>${escape(g.title)}${g.legal ? ' · LEGAL DRAFT' : ''}</h2><p>${escape(g.source)}</p>${g.rows.map(([label, a, e]) => `<article><small>${escape(label)} · ${label === 'Approved credit wording' ? 'APPROVED WORDING / LOCALE UNPUBLISHED' : label === 'Company display name' ? 'APPROVED DISPLAY NAME / REGISTRATION UNVERIFIED' : 'DRAFT'}</small><div class="pair"><div lang="ar" dir="rtl">${escape(a)}</div><div lang="en" dir="ltr">${escape(e)}</div></div></article>`).join('')}</section>`).join('')}</main></html>`,
);
console.log(
  `Prepared ${groups.length} groups, ${groups.reduce((n, g) => n + g.rows.length, 0)} paired review rows. Local/staging review only; production approval gates remain closed.`,
);
