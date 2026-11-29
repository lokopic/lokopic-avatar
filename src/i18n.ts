export type Language = 'ar' | 'en';

export type NavKey = 'labs' | 'studio' | 'openings' | 'shop' | 'contact';

export type PillKey = 'pitch' | 'work' | 'hello' | 'operate';

export type TopicKey = NavKey | PillKey;

export interface EditorialContent {
  kicker: string;
  heading: string;
  lead: string;
  items: Array<{label: string; detail: string}>;
  showForm?: boolean;
  formPlaceholder?: string;
  submitLabel?: string;
}

export const CONTACT_INSTAGRAM_LABEL = 'instagram.com/lokopic';
export const CONTACT_INSTAGRAM_URL = 'https://instagram.com/lokopic';

export const NAV_KEYS: Array<Exclude<NavKey, 'contact'>> = [
  'labs',
  'studio',
  'openings',
  'shop',
];

export const PILL_KEYS: PillKey[] = ['pitch', 'work', 'hello', 'operate'];

export const TRANSLATIONS: Record<
  Language,
  {
    nav: Record<NavKey, string>;
    skipToContent: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    hero: {
      introLine1: string;
      introLine2: string;
      typewriter: string;
      pills: Record<PillKey, string>;
      reachUsPrefix: string;
      contactAriaLabel: string;
    };
    sheet: {
      closeLabel: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messageLabel: string;
      orReach: string;
      invalidEmailError: string;
      shortMessageError: string;
      receivedTitle: string;
      receivedBodyPrefix: string;
      receivedBodyMid: string;
      receivedBodySuffix: string;
      defaultSubmit: string;
      topics: Record<TopicKey, EditorialContent>;
    };
  }
> = {
  ar: {
    nav: {
      labs: 'المختبر',
      studio: 'الاستوديو',
      openings: 'الفرص',
      shop: 'المتجر',
      contact: 'تواصل معي',
    },
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    openMenuLabel: 'فتح القائمة',
    closeMenuLabel: 'إغلاق القائمة',
    hero: {
      introLine1: 'مرحباً بك في عالم لوكوبيك،',
      introLine2: 'حيث تلتقي الرؤية الإبداعية بالتجربة التفاعلية',
      typewriter: 'يا أهلاً وسهلاً بالشبيبة',
      pills: {
        pitch: 'اطرح فكرتك',
        work: 'اعمل معنا',
        hello: 'أرسل تحية سريعة',
        operate: 'كيف نعمل',
      },
      reachUsPrefix: 'تواصل معي:',
      contactAriaLabel: `زيارة حساب إنستغرام ${CONTACT_INSTAGRAM_LABEL}`,
    },
    sheet: {
      closeLabel: 'إغلاق النافذة',
      namePlaceholder: 'الاسم',
      emailPlaceholder: 'البريد الإلكتروني',
      messageLabel: 'الرسالة',
      orReach: 'أو تواصل معي عبر',
      invalidEmailError: 'يرجى إدخال بريد إلكتروني صحيح.',
      shortMessageError: 'يرجى كتابة رسالة قصيرة قبل الإرسال.',
      receivedTitle: 'وصلت رسالتك بنجاح.',
      receivedBodyPrefix: 'شكراً لك',
      receivedBodyMid: 'تم تسجيل رسالتك على البريد',
      receivedBodySuffix: `ويمكنك أيضاً متابعتنا على ${CONTACT_INSTAGRAM_LABEL}.`,
      defaultSubmit: 'إرسال',
      topics: {
        labs: {
          kicker: 'مختبر لوكوبيك',
          heading: 'أبحاث وتجارب تفاعلية على حافة التصميم.',
          lead: 'نماذج أولية، واجهات مكانية، وتجارب ويب حركية نطورها بين المشاريع.',
          items: [
            {
              label: '٠١. واجهات متفاعلة بالحركة',
              detail: 'تجارب فيديو تفاعلي يستجيب لحركة المؤشر واللمس بسلاسة فائقة.',
            },
            {
              label: '٠٢. مؤثرات بصرية لحظية',
              detail: 'تقنيات WebGL مصممة خصيصاً لسرد بصري فني للمنتجات والهويات.',
            },
            {
              label: '٠٣. أنظمة تايبوغرافي حركية',
              detail: 'خطوط عربية ولاتينية متغيرة تتجاوب مع إيقاع التفاعل.',
            },
          ],
        },
        studio: {
          kicker: 'استوديو لوكوبيك',
          heading: 'توجيه فني، منتجات رقمية، وعوالم بصرية متكاملة.',
          lead: 'نتعاون مع المؤسسين والفرق الطموحة التي تبحث عن دقة بصرية وسرعة وحضور لا يُنسى.',
          items: [
            {
              label: 'الهوية والأنظمة البصرية',
              detail: 'تصميم الهويات، التايبوغرافي، التوجيه الفني، وأنظمة التصميم الحية.',
            },
            {
              label: 'المواقع التفاعلية الرائدة',
              detail: 'تجارب ويب مبنية بعناية هندسية وأداء سلس على مختلف الشاشات.',
            },
            {
              label: 'تصميم المنتجات الرقمية',
              detail: 'واجهات من الصفر للأدوات الإبداعية والتطبيقات الحديثة.',
            },
          ],
        },
        openings: {
          kicker: 'الفرص المتاحة',
          heading: 'فريق صغير. حرفة عالية. استقلالية كاملة.',
          lead: 'نعمل كاستوديو متعدد التخصصات يجمع بين التصميم والبرمجة الإبداعية عن بُعد.',
          items: [
            {
              label: 'مطور تقنيات إبداعية',
              detail: 'دوام كامل · React وTypeScript وWebGL والحركة التفاعلية.',
            },
            {
              label: 'مصمم هويات أول',
              detail: 'دوام كامل · الأنظمة التحريرية، الهوية البصرية، والتوجيه الفني.',
            },
            {
              label: 'مهندس تصميم واجهات',
              detail: 'دوام كامل · تفاصيل التفاعل، الأداء، وبناء النماذج الحية.',
            },
          ],
          showForm: true,
          formPlaceholder: 'شارك رابط أعمالك وما الذي يجذبك في لوكوبيك...',
          submitLabel: 'إرسال الأعمال',
        },
        shop: {
          kicker: 'إصدارات لوكوبيك',
          heading: 'مطبوعات فنية وقطع محدودة الإصدار.',
          lead: 'إصدارات مادية مرقمة تُنتج بكميات محدودة بعناية فائقة.',
          items: [
            {
              label: 'كتاب الأرشيف | العدد ٠٤',
              detail: '٢٢٠ صفحة بتجليد سويسري لأبرز المشاريع التفاعلية | ٦٨$',
            },
            {
              label: 'تيشيرت الاستوديو القطني',
              detail: 'قطن عضوي ثقيل ٣٤٠ جم بلون أسود مطفي | ٨٥$',
            },
            {
              label: 'قطعة مكتب معدنية ✳︎',
              detail: 'ألمنيوم مؤكسد ومصقول بدقة عالية | ١١٠$',
            },
          ],
        },
        contact: {
          kicker: 'تواصل مباشر',
          heading: 'ابدأ المحادثة معنا مباشرة.',
          lead: 'أخبرنا بما تعمل عليه، والجدول الزمني، وما تطمح للوصول إليه.',
          items: [],
          showForm: true,
          formPlaceholder: 'حدثنا عن مشروعك أو فكرتك أو الجدول الزمني...',
          submitLabel: 'إرسال الرسالة',
        },
        pitch: {
          kicker: 'مشروع جديد',
          heading: 'اطرح فكرتك.',
          lead: 'سواء كان إطلاقاً جديداً أو إعادة بناء لمنتج أو هوية بصرية طموحة، شاركنا الخطوط العريضة هنا.',
          items: [],
          showForm: true,
          formPlaceholder: 'اشرح فكرتك بإيجاز، وموعد الإطلاق المتوقع، وأي روابط...',
          submitLabel: 'إرسال الفكرة',
        },
        work: {
          kicker: 'انضم إلى لوكوبيك',
          heading: 'اعمل معنا.',
          lead: 'نبحث عن أصحاب الذوق الرفيع والقدرة على التصميم والتنفيذ بوضوح وإتقان.',
          items: [
            {
              label: 'مطور تقنيات إبداعية',
              detail: 'الويب التفاعلي، المؤثرات البصرية، والواجهات الحركية.',
            },
            {
              label: 'مصمم منتجات وهويات أول',
              detail: 'توجيه بصري متكامل وبناء أنظمة تصميم متماسكة.',
            },
          ],
          showForm: true,
          formPlaceholder: 'أضف رابط معرض أعمالك ونبذة قصيرة عنك...',
          submitLabel: 'عرّفنا بنفسك',
        },
        hello: {
          kicker: 'تحية سريعة',
          heading: 'أرسل تحية سريعة.',
          lead: 'لا حاجة لعرض تقديمي رسمي. اترك رسالة قصيرة وسنرد عليك خلال يوم عمل واحد.',
          items: [],
          showForm: true,
          formPlaceholder: 'اكتب رسالتك السريعة هنا...',
          submitLabel: 'إرسال التحية',
        },
        operate: {
          kicker: 'منهجية العمل',
          heading: 'كيف نعمل في لوكوبيك.',
          lead: 'أربع مراحل مركزة من أول محادثة حتى الإطلاق الفعلي | دون تعقيد أو طبقات إدارية.',
          items: [
            {
              label: '٠١. التأطير (الأسبوع ١)',
              detail: 'فهم الجوهر، تحديد التموضع، ورسم أوضح مسار إبداعي.',
            },
            {
              label: '٠٢. التوجيه (الأسبوع ٢-٣)',
              detail: 'نماذج تفاعلية وتايبوغرافي حية بدلاً من الشرائح الجامدة.',
            },
            {
              label: '٠٣. الهندسة والتنفيذ (الأسبوع ٤-٧)',
              detail: 'كود إنتاجي مصقول يكتبه نفس الفريق الذي صمم التجربة.',
            },
            {
              label: '٠٤. الإطلاق والتسليم (الأسبوع ٨)',
              detail: 'ضبط الأداء، اختبار شامل، وتسليم كامل للنظام.',
            },
          ],
        },
      },
    },
  },
  en: {
    nav: {
      labs: 'Labs',
      studio: 'Studio',
      openings: 'Openings',
      shop: 'Shop',
      contact: 'Get in touch',
    },
    skipToContent: 'Skip to main content',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    hero: {
      introLine1: 'Hey there, welcome to lokopic,',
      introLine2: 'Where creative direction meets interactive craft',
      typewriter:
        'Glad you stopped in. Good taste tends to find us. Now, what are we building?',
      pills: {
        pitch: 'Pitch us an idea',
        work: 'Come work here',
        hello: 'Send a brief hello',
        operate: 'See how we operate',
      },
      reachUsPrefix: 'Reach me:',
      contactAriaLabel: `Visit Instagram profile ${CONTACT_INSTAGRAM_LABEL}`,
    },
    sheet: {
      closeLabel: 'Close panel',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Email address',
      messageLabel: 'Your message',
      orReach: 'Or reach me on',
      invalidEmailError: 'Please enter a valid email address.',
      shortMessageError: 'Please include a brief note before sending.',
      receivedTitle: 'Message received.',
      receivedBodyPrefix: 'Thank you',
      receivedBodyMid: 'We logged your note for',
      receivedBodySuffix: `and you can also reach me anytime on ${CONTACT_INSTAGRAM_LABEL}.`,
      defaultSubmit: 'Send',
      topics: {
        labs: {
          kicker: 'lokopic Labs',
          heading: 'Applied R&D at the edge of interaction.',
          lead: 'Internal prototypes, spatial interfaces, and kinetic web experiments developed between client commissions.',
          items: [
            {
              label: '01. Motion-Scrubbed Canvas',
              detail: 'Interactive video architecture responding fluidly to pointer and touch movement.',
            },
            {
              label: '02. Tactile Shaders',
              detail: 'Real-time WebGL optics tuned for editorial product storytelling.',
            },
            {
              label: '03. Kinetic Type Systems',
              detail: 'Bilingual variable display typography responding to interaction velocity.',
            },
          ],
        },
        studio: {
          kicker: 'lokopic Studio',
          heading: 'Brand direction, digital products, and flagship worlds.',
          lead: 'We partner with founders and design leaders who care deeply about visual precision, speed, and unmistakable point of view.',
          items: [
            {
              label: 'Identity & Systems',
              detail: 'Visual identity, typography, art direction, and living design systems.',
            },
            {
              label: 'Digital Flagships',
              detail: 'Interactive web experiences engineered for smooth tactile responsiveness.',
            },
            {
              label: 'Product Design',
              detail: 'Zero-to-one interfaces for creative software and next-generation hardware.',
            },
          ],
        },
        openings: {
          kicker: 'Careers',
          heading: 'Small teams. Senior craft. High autonomy.',
          lead: 'We operate as a tight multidisciplinary studio across remote time zones.',
          items: [
            {
              label: 'Creative Technologist',
              detail: 'Full-time · WebGL, React, TypeScript, real-time motion.',
            },
            {
              label: 'Senior Brand Designer',
              detail: 'Full-time · Editorial systems, identity, art direction.',
            },
            {
              label: 'Design Engineer',
              detail: 'Full-time · Interface craft, interaction systems, prototyping.',
            },
          ],
          showForm: true,
          formPlaceholder: 'Share a link to your work and what draws you to lokopic...',
          submitLabel: 'Send portfolio',
        },
        shop: {
          kicker: 'lokopic Editions',
          heading: 'Printed matter, utility objects, and studio releases.',
          lead: 'Limited-run physical editions produced in small numbered batches.',
          items: [
            {
              label: 'Monograph No. 04',
              detail: '220pp Swiss-bound archive of interactive commissions | $68',
            },
            {
              label: 'Studio Heavyweight Tee',
              detail: '340gsm organic cotton, pigment-dyed obsidian | $85',
            },
            {
              label: 'Asterisk Desk Weight',
              detail: 'Bead-blasted anodized aluminum | $110',
            },
          ],
        },
        contact: {
          kicker: 'Direct Line',
          heading: 'Start a conversation directly.',
          lead: 'Tell us what you are building, your timeline, and where you want to push past the expected.',
          items: [],
          showForm: true,
          formPlaceholder: 'Tell us about your project, timeline, or ambitions...',
          submitLabel: 'Send inquiry',
        },
        pitch: {
          kicker: 'New Commission',
          heading: 'Pitch us an idea.',
          lead: 'Whether it is a flagship launch, a product rethink, or an ambitious brand world, share the rough shape below.',
          items: [],
          showForm: true,
          formPlaceholder: 'Outline your idea, target launch window, and links...',
          submitLabel: 'Submit pitch',
        },
        work: {
          kicker: 'Join lokopic',
          heading: 'Come work here.',
          lead: 'We hire people with strong taste, crisp judgment, and the range to design and ship without hand-holding.',
          items: [
            {
              label: 'Creative Technologist',
              detail: 'Interactive web, shaders, kinetic interfaces.',
            },
            {
              label: 'Senior Product & Brand Designer',
              detail: 'End-to-end visual direction and design systems.',
            },
          ],
          showForm: true,
          formPlaceholder: 'Paste your portfolio URL and a short note...',
          submitLabel: 'Introduce yourself',
        },
        hello: {
          kicker: 'Say Hello',
          heading: 'Send a brief hello.',
          lead: 'No deck required. Drop a note and someone from the studio will get back within one business day.',
          items: [],
          showForm: true,
          formPlaceholder: 'Write a quick note...',
          submitLabel: 'Send hello',
        },
        operate: {
          kicker: 'Studio Process',
          heading: 'How lokopic operates.',
          lead: 'Four focused phases from first conversation to production handoff | no layers of account management.',
          items: [
            {
              label: '01. Framing (Week 1)',
              detail: 'Audit, positioning tension, and sharpest creative territory.',
            },
            {
              label: '02. Direction (Weeks 2-3)',
              detail: 'Live typographic and motion prototypes instead of static slides.',
            },
            {
              label: '03. Engineering (Weeks 4-7)',
              detail: 'Production code crafted by the same people who designed it.',
            },
            {
              label: '04. Launch & Transfer (Week 8)',
              detail: 'Performance tuning, QA, and full system handover.',
            },
          ],
        },
      },
    },
  },
};
