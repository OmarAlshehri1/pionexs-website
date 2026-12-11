import { defineSections, type PracticeArea, type SourcedContent } from '../types';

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
  },
} as const satisfies SourcedContent<{ hero: string; about: string; values: readonly string[] }>;

export const publishedStatistics = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: true,
  value: [
    { label: 'استشارة قانونية', value: '800+' },
    { label: 'قضية ناجحة', value: '200+' },
    { label: 'خبرة قانونية', value: '8+ سنوات' },
  ],
} as const satisfies SourcedContent<readonly { label: string; value: string }[]>;

// Future page definitions only: no rail or homepage sections are rendered in Phase 02.
export const homeSections = defineSections([
  { id: 'introduction', label: 'الرئيسية' },
  { id: 'about', label: 'نبذة عنا' },
  { id: 'approach', label: 'لماذا تختار مكتبنا؟' },
  { id: 'practice', label: 'مجالاتنا القانونية' },
  { id: 'process', label: 'خطوات عملنا' },
  { id: 'contact', label: 'تواصل معنا' },
] as const);

export const practiceAreas = {
  locale: 'ar',
  status: 'published-source',
  source: 'https://pionexs.com/services/',
  productionConfirmationRequired: true,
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
