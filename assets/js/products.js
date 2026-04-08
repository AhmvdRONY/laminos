const WHATSAPP_NUMBER = "201503773790";
const WINDOW_IMAGES = [
  "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1616593969747-4797dc75033e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
];
const DOOR_IMAGES = [
  "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600585154205-3d4e4d5f8b20?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
];
const KITCHEN_IMAGES = [
  "https://images.unsplash.com/photo-1556911220-bda9f7f7597e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1600&q=80",
];
const PRODUCTS = [
  {
    id: "w1",
    category: "windows",
    categoryLabel: "النوافذ",
    name: "نافذة سكاي لاين المنزلقة",
    shortDescription: "أناقة عصرية مع عزل حراري يرفع قيمة مشروعك.",
    description:
      "حل عملي فاخر يمنحك حركة سلسة، عزل ممتاز، وإطلالة نظيفة تضيف لمسة راقية للمساحات الحديثة.",
    tags: ["منزلق", "عزل حراري", "سكني"],
    specifications: {
      الخامة: "ألمنيوم مطلي بودرة",
      المقاسات: "120x120 سم، 150x150 سم، حسب الطلب",
      الألوان: "أسود مطفي، فضي، شامبين",
      الزجاج: "دبل جلاس 6+12+6 مم",
    },
    images: WINDOW_IMAGES,
  },
  {
    id: "w2",
    category: "windows",
    categoryLabel: "النوافذ",
    name: "نافذة بانوراما زاوية",
    shortDescription: "إطلالة بانورامية فاخرة تضاعف الإضاءة الطبيعية.",
    description:
      "تصميم زاوية فاخر يوسع الرؤية ويمنح واجهتك حضورًا معماريًا قويًا مع ثبات وأداء طويل المدى.",
    tags: ["بانورامي", "فاخر", "تجاري"],
    specifications: {
      الخامة: "ألمنيوم مؤكسد",
      المقاسات: "وحدات زاوية حسب الطلب",
      الألوان: "رمادي جرافيت، معدني",
      الزجاج: "زجاج مصفح مقسّى",
    },
    images: [WINDOW_IMAGES[1], WINDOW_IMAGES[2], WINDOW_IMAGES[0]],
  },
  {
    id: "d1",
    category: "doors",
    categoryLabel: "الأبواب",
    name: "باب دخول آمن",
    shortDescription: "أمان أعلى بتصميم أنيق يليق بمدخل مشروعك.",
    description:
      "باب رئيسي متين يجمع بين الحماية العالية، العزل الموثوق، والمظهر الراقي للمنازل والمكاتب.",
    tags: ["أمان", "باب رئيسي", "سكني"],
    specifications: {
      الخامة: "قطاعات ألمنيوم مدعمة",
      المقاسات: "100x220 سم، حسب الطلب",
      الألوان: "أسود، برونزي، أبيض",
      الملحقات: "قفل متعدد النقاط",
    },
    images: DOOR_IMAGES,
  },
  {
    id: "d2",
    category: "doors",
    categoryLabel: "الأبواب",
    name: "باب باتيو بدون إطار",
    shortDescription: "مساحات أوسع ورؤية أنقى بتصميم منزلق فاخر.",
    description:
      "حل مثالي للمساحات المفتوحة يمنحك إطلالة بانورامية وحركة انسيابية مع مقاومة ممتازة للعوامل الجوية.",
    tags: ["منزلق", "باتيو", "فاخر"],
    specifications: {
      الخامة: "ألمنيوم مقاوم للرطوبة",
      المقاسات: "حتى 4 متر للوح الواحد",
      الألوان: "أنثراسيت، فضي",
      الملحقات: "بكرات إغلاق ناعم",
    },
    images: [DOOR_IMAGES[2], DOOR_IMAGES[0], DOOR_IMAGES[1]],
  },
  {
    id: "k1",
    category: "kitchens",
    categoryLabel: "المطابخ",
    name: "مطبخ نوفا المعياري",
    shortDescription: "تصميم ذكي يضاعف التخزين ويمنح مطبخك طابعًا راقيًا.",
    description:
      "نظام مطبخ متكامل مقاوم للرطوبة والصدأ، يجمع بين العملية العالية والمظهر العصري للاستخدام اليومي.",
    tags: ["موديولار", "تخزين", "عائلي"],
    specifications: {
      الخامة: "هيكل ألمنيوم + واجهات HPL",
      المقاسات: "وحدات حسب الطلب",
      الألوان: "تيتانيوم، أسود مطفي، أبيض لؤلؤي",
      السطح: "متوافق مع الكوارتز والجرانيت",
    },
    images: KITCHEN_IMAGES,
  },
  {
    id: "k2",
    category: "kitchens",
    categoryLabel: "المطابخ",
    name: "طقم مطبخ شيف برو",
    shortDescription: "أداء احترافي ومتانة عالية للمطابخ كثيرة الاستخدام.",
    description:
      "خيار قوي بمساحات تخزين أكبر وجودة تصنيع ممتازة يناسب الاستخدام المستمر ويضمن عمرًا أطول.",
    tags: ["احترافي", "متين", "مقاوم للرطوبة"],
    specifications: {
      الخامة: "وحدات ألمنيوم مؤكسدة",
      المقاسات: "خطي وL حسب الطلب",
      الألوان: "رمادي فولاذي، فحمي، بيج",
      الإكسسوارات: "منظمات داخلية وإضاءة مدمجة",
    },
    images: [KITCHEN_IMAGES[2], KITCHEN_IMAGES[0], KITCHEN_IMAGES[1]],
  },
];
