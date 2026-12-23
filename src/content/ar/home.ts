import { defineSections, type HomeCopy, type PracticeArea, type SourcedContent } from '../types';

export const arabicIntroduction = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: false,
  value: {
    hero: 'بتكاتف هامات قانونية وطبية متخصصة نفتخر بتقديم الخدمات القانونية لكم.',
    about:
      'رواد القانون والصحة شركة محاماة في الطائف متخصصة في المحاماة والاستشارات القانونية والتوثيق، تقدم خدمات عدلية متكاملة عبر نخبة من المحامين والمستشارين والموثقين والمحكّمين، لضمان تحقيق العدالة بأعلى المعايير. وإيمانا باهمية التخصص، أنشأنا قسمًا خاصًا لقضايا لاخطاء الطبية، يضم فريقا مشتركا من المحامين والاطباء الاستشاريين، لتقديم حلول دقيقة من مختصين قانونيًا وطبّيّا.',
    values: ['الثقة', 'العدالة', 'الالتزام'],
    whyChoose:
      'نقدم خدمات قانونية متكاملة تعتمد على خبرة واسعة ودقة عالية في دراسة القضايا، ويتميز مكتبنا بوجود محامين متخصّصين ومستشارين دكاترة يجمعون بين المعرفة القانونية والعمق العلمي، مما يمنح عملاءنا حلولاً دقيقة ورؤية احترافية في كل مجال. نحن نعمل بمنهجية مدروسة تضمن فهمًا شاملاً للملفات القانونية، وتحليلًا مهنيًا ينسجم مع الأنظمة السعودية، لنقدم لكم نتائج موثوقة وخدمات قانونية ترتقي لمستوى توقعاتكم.',
    closing:
      'دع فريقنا من المحامين ذوي الخبرة يتولى قضاياكم ويمثلكم أمام الجهات القضائية بكل احترافية.',
    process: [
      {
        title: 'التحقيق وجمع المعلومات',
        description: 'تحليل تفاصيل القضية وجمع المستندات والحقائق الأساسية.',
      },
      {
        title: 'الخبرة والمعرفة الداخلية',
        description: 'توظيف خبرات فريقنا المتخصص لدراسة جميع الجوانب.',
      },
      {
        title: 'البحث والتحليل القانوني',
        description: 'مراجعة الأنظمة واللوائح لإيجاد أفضل المسارات القانونية.',
      },
      {
        title: 'تقديم الحلول القانونية',
        description: 'صياغة حلول عملية وتمثيلكم باحتراف للوصول لنتائج عادلة.',
      },
    ],
  },
} as const satisfies SourcedContent<HomeCopy>;

export const publishedStatistics = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: false,
  value: [
    { label: 'استشارة قانونية', value: '800+' },
    { label: 'قضية ناجحة', value: '200+' },
    { label: 'خبرة قانونية', value: '8+ سنوات' },
  ],
} as const satisfies SourcedContent<readonly { label: string; value: string }[]>;

// Actual Phase 05 section groups. Values belong to about; statistics belong to approach.
export const homeSections = defineSections([
  { id: 'introduction', label: 'الرئيسية', surface: 'forest' },
  { id: 'about', label: 'نبذة عنا', surface: 'paper' },
  { id: 'approach', label: 'لماذا تختار مكتبنا؟', surface: 'forest' },
  { id: 'practice', label: 'مجالاتنا القانونية', surface: 'paper' },
  { id: 'process', label: 'خطوات عملنا', surface: 'sand' },
  { id: 'contact', label: 'تواصل معنا', surface: 'forest' },
] as const);

export const practiceAreas = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/services/',
  additionalSources: ['https://pionexs.com/'],
  productionConfirmationRequired: false,
  value: [
    {
      id: 'civil',
      title: 'القضايا المدنية والعقارية',
      description: 'معالجة قانونية للنزاعات المدنية، قضايا العقارات، والمطالبات المالية المتنوعة.',
      servicesTitle: 'القضايا المدنية والعقارية',
      services: [
        'دعاوى الحقوق المدنية',
        'دعاوى بين المالك والمستأجر',
        'دعاوى نزاعات بشأن العقارات',
        'دعاوى مطالبات الأضرار بالممتلكات',
        'التوثيق القانوني',
      ],
    },
    {
      id: 'commercial',
      title: 'القضايا التجارية وقطاع الأعمال',
      description: 'خدمات متخصصة في النزاعات التجارية، عقود الشركات، وحلول قطاع الأعمال',
      servicesTitle: 'القضايا التجارية وقطاع الأعمال',
      services: [
        'دعاوى تتعلق بالأعمال التجارية الصغيرة',
        'قطاع الأعمال والشركات',
        'العقود والاتفاقيات',
        'الاستثمار الأجنبي',
        'تسوية الديون',
      ],
    },
    {
      id: 'criminal',
      title: 'القضايا الجنائية',
      description: 'تمثيل قانوني في الدعاوى الجنائية، إجراءات التحقيق، والدفاع أمام المحاكم.',
      servicesTitle: 'القضايا الجنائية',
      services: [
        'دعاوى الدفاع الجنائي',
        'دعاوى سوء الممارسة المهنية القانونية',
        'دعاوى الأضرار الناجمة عن الماء',
        'قضايا حماية المستهلك',
        'الترافع والتقاضي',
      ],
      reviewNote:
        'Unusual water-damage wording/category preserved exactly; owner confirmation required.',
    },
    {
      id: 'administrative',
      title: 'القضايا الإدارية',
      description: 'متابعة الدعاوى الإدارية، الاعتراض على القرارات الحكومية، وأحكام ديوان المظالم.',
      servicesTitle: 'القضايا الإدارية والدعاوى ضد الجهات الحكومية',
      services: [
        'دعاوى قضائية ضد جهات حكومية',
        'التقاضي المؤسسي',
        'الدراسات والتقارير القانونية',
        'الصلح والتسوية الودية',
        'القانون الدولي',
      ],
    },
    {
      id: 'medical',
      title: 'القضايا الطبية والصحية',
      description: 'خبرة في قضايا الأخطاء الطبية، نزاعات المنشآت الصحية، والمسؤولية المهنية.',
      servicesTitle: 'القضايا الطبية والصحية',
      services: [
        'الخدمات الخاصة بقضايا الأخطاء الطبية',
        'الخدمات الخاصة بالمنشآت الصحية',
        'دعاوى متعلقة بمساعدات ذوي الاحتياجات الخاصة',
        'الاستشارات المهنية',
        'محاماة في المجال الطبي',
      ],
    },
    {
      id: 'personal',
      title: 'الوصايا والتركات والأحوال الشخصية',
      description: 'إدارة قضايا الوصايا والتركات، النزاعات الأسرية، وإجراءات الأحوال الشخصية.',
      servicesTitle: 'قضايا الأحوال الشخصية والوصايا',
      services: [
        'خدمة إعداد الوصية',
        'دعاوى لإثبات صحة الوصية',
        'التركات والوصايا والأوقاف',
        'دعاوى التوكيل والممتلكات',
        'الاستشارات القانونية والشرعية',
      ],
    },
  ],
} as const satisfies SourcedContent<readonly PracticeArea[]>;

export type HomeSectionId = (typeof homeSections)[number]['id'];

export const homepageClosingTitle = 'تعرف على شركة رواد القانون والصحة';

export const homeFooter = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: false,
  value: {
    pagesHeading: 'أهم الصفحات',
    practicesHeading: 'مجالاتنا',
    contactHeading: 'تواصل معنا',
    practiceIds: ['commercial', 'civil', 'criminal', 'medical'],
    copyright: 'جميع الحقوق محفوظة لدى رواد القانون والصحة (©2025)',
  },
} as const satisfies SourcedContent<{
  pagesHeading: string;
  practicesHeading: string;
  contactHeading: string;
  practiceIds: readonly (typeof practiceAreas.value)[number]['id'][];
  copyright: string;
}>;
