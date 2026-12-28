export const categories = [
  {
    slug: "necklaces",
    name: "گردنبندها",
    description:
      "زنجیرهای ظریف و آویزهای مجسمه‌وار، برای راحتی روزمره و درخشش شبانه.",
    image: "/images/necklace-main.jpeg",
    imageAlt: "زنجیر طلای ظریف با آویز قطره‌ای روی پایه سنگی در نور گرم آفتاب",
  },
  {
    slug: "rings",
    name: "انگشترها",
    description:
      "انگشترهای مجسمه‌وار و قطعات ساده‌ای که به‌آسانی روی هم پوشیده می‌شوند.",
    image: "/images/ring-main.webp",
    imageAlt: "دو حلقه طلا روی بالشتک قهوه‌ای در کنار بلوک‌های تراورتن",
  },
  {
    slug: "earrings",
    name: "گوشواره‌ها",
    description:
      "آویزها و حلقه‌هایی که نور را به زیبایی بازتاب می‌دهند و جلوه‌ای چشمگیر دارند.",
    image: "/images/earrings-main.webp",
    imageAlt: "گوشواره حلقه‌ای و قطره‌ای طلا در کاسه سرامیکی کنار سنگ‌های تراورتن",
  },
  {
    slug: "bracelets",
    name: "دستبندها",
    description:
      "دستبندهای روان و زنجیرهای ظریفی که دور مچ قرار می‌گیرند و استایل را کامل می‌کنند.",
    image: "/images/bracelet-main.jpeg",
    imageAlt: "دستبند و زنجیر طلا روی بلوک‌های تراورتن و ابریشم",
  },
];

// Demo catalog: names, prices, and specifications are illustrative.
// Each category follows the supplied image set order: 01, 02, 03, 04.
export const products = [
  {
    slug: "serein-bar-necklace",
    name: "گردنبند میله‌ای سرین",
    category: "necklaces",
    price: 890,
    image: "/images/products/necklace-01.webp",
    imageAlt:
      "گردنبند طلا با آویز میله‌ای و ردیف سنگ‌های روشن مستطیلی روی پایه کرم",
    shortDescription: "آویز میله‌ای باریک با ردیفی از سنگ‌های روشن.",
    description:
      "سرین با آویز میله‌ای ظریف و ردیفی از سنگ‌های روشن، جلوه‌ای ساده و هماهنگ به زنجیر طلا می‌بخشد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "زنجیر ۴۲ سانتی‌متر · آویز میله‌ای ۱۸ میلی‌متر",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "verdant-oval-pendant",
    name: "آویز بیضی وردنت",
    category: "necklaces",
    price: 1180,
    image: "/images/products/necklace-02.webp",
    imageAlt:
      "گردنبند طلا با سنگ سبز بیضی در مرکز و هاله روشن روی پایه زیور",
    shortDescription: "سنگ سبز بیضی در هاله‌ای نرم و روشن.",
    description:
      "وردنت سنگ سبز بیضی را در هاله‌ای روشن و نرم قرار می‌دهد؛ زنجیر ظریف طلا، این قطعه را سبک و روزمره نگه می‌دارد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "زنجیر ۴۲ سانتی‌متر · آویز بیضی ۱۶ میلی‌متر",
    stones: "سنگ سبز آزمایشگاهی در مرکز · سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "orbit-link-necklace",
    name: "گردنبند حلقه مداری",
    category: "necklaces",
    price: 1090,
    image: "/images/products/necklace-03.webp",
    imageAlt:
      "گردنبند طلا با دو حلقه در‌هم‌تنیده، یکی ساده و دیگری سنگ‌نشان",
    shortDescription: "حلقه‌های در‌هم‌تنیده با پرداخت براق و سنگ‌نشان.",
    description:
      "آربیت دو حلقهٔ در‌هم‌تنیده را در یک آویز روان گرد هم می‌آورد؛ یکی براق و دیگری سنگ‌نشان.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق با پرداخت ترکیبی",
    dimensions: "زنجیر ۴۲ سانتی‌متر · آویز حلقه‌ای ۲۲ میلی‌متر",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "fleuria-star-pendant",
    name: "آویز ستاره فلوریا",
    category: "necklaces",
    price: 1040,
    image: "/images/products/necklace-04.webp",
    imageAlt:
      "گردنبند طلا با آویز گل‌دار و سنگ روشن در مرکز",
    shortDescription: "فرم گل‌دار و باشکوه با سنگ روشن در مرکز.",
    description:
      "فلوریا با گلبرگ‌های ظریف و سنگ روشن در مرکز، فرم گل‌دار و باشکوهی به آویز می‌دهد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق با گلبرگ‌های بافت‌دار",
    dimensions: "زنجیر ۴۲ سانتی‌متر · آویز گل ۲۰ میلی‌متر",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "emeraude-square-ring",
    name: "انگشتر زمرد مربع",
    category: "rings",
    price: 1320,
    image: "/images/products/ring-01.webp",
    imageAlt:
      "انگشتر طلا با سنگ سبز مربع در مرکز و دو سنگ روشن در دو سوی آن",
    shortDescription: "سنگ سبز مربع در مرکز و دو سنگ روشن در دو سوی آن.",
    description:
      "سنگ زمرد مربع در مرکز و دو سنگ روشن در دو سوی آن، تعادل و درخشش این انگشتر را می‌سازد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "سایز ۵–۹ · بدنه ۲٫۴ میلی‌متر",
    stones: "سنگ سبز آزمایشگاهی در مرکز · سنگ‌های سفید آزمایشگاهی در دو سوی آن",
  },
  {
    slug: "botanica-leaf-ring",
    name: "انگشتر برگ بوتانیکا",
    category: "rings",
    price: 1180,
    image: "/images/products/ring-02.webp",
    imageAlt:
      "انگشتر طلا با طرح برجسته برگ و سنگ‌های روشن",
    shortDescription: "فرم برجسته و گیاهی با جزئیات سنگ روشن.",
    description:
      "بوتانیکا با الهام از برگ‌های ظریف، فرم ارگانیک و برجسته‌ای به انگشتر می‌دهد که به‌آرامی روی انگشت می‌نشیند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "سایز ۵–۹ · بدنه ۲٫۲ میلی‌متر",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "coeur-heart-ring",
    name: "انگشتر قلب کوئر",
    category: "rings",
    price: 1260,
    image: "/images/products/ring-03.webp",
    imageAlt: "انگشتر طلا با سنگ قلبی روشن در مرکز",
    shortDescription: "فرم نرم قلب با سنگ روشن در مرکز.",
    description:
      "کوئر سنگ قلبی روشن را در قاب طلای باریک قرار می‌دهد؛ فرمی ساده با حس رمانتیک و ماندگار.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "سایز ۵–۹ · بدنه ۲٫۲ میلی‌متر",
    stones: "سنگ سفید قلبی آزمایشگاهی",
  },
  {
    slug: "rubis-halo-ring",
    name: "انگشتر هاله روبی",
    category: "rings",
    price: 1390,
    image: "/images/products/ring-04.webp",
    imageAlt:
      "انگشتر طلا با سنگ قرمز گرد در مرکز و هاله گل‌دار",
    shortDescription: "سنگ قرمز گرد در هاله‌ای گل‌دار از سنگ‌های روشن.",
    description:
      "روبی سنگ قرمز گرد را در هاله‌ای گل‌دار از سنگ‌های روشن احاطه می‌کند و درخششی کلاسیک می‌آفریند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "سایز ۵–۹ · بدنه ۲٫۴ میلی‌متر",
    stones: "سنگ قرمز آزمایشگاهی در مرکز · سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "noeud-knot-earrings",
    name: "گوشواره گره نود",
    category: "earrings",
    price: 620,
    image: "/images/products/earrings-01.webp",
    imageAlt: "جفت گوشواره گره‌ای طلای تراش‌خورده روی پایه نمایش کرم",
    shortDescription: "گره‌های طلایی تراش‌خورده با فرم پیچ‌خورده و نرم.",
    description:
      "نود با گره‌های فشرده و تراش‌خورده طلا، جلوه‌ای مجسمه‌وار و در عین حال سبک برای استفاده روزمره دارد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "گره ۱۸ میلی‌متر · پشتی مطمئن",
    stones: "بدون سنگ",
  },
  {
    slug: "perle-drop-earrings",
    name: "گوشواره آویز پرل",
    category: "earrings",
    price: 840,
    image: "/images/products/earrings-02.webp",
    imageAlt:
      "گوشواره آویز طلا با قطره‌های مرواریدی و گل‌های روشن",
    shortDescription: "قطره‌های مرواریدی با گل‌های ظریف و سنگ‌های روشن.",
    description:
      "پرل قطره‌های مرواریدی را با گل‌های ظریف و سنگ‌های روشن ترکیب می‌کند؛ جفتی لطیف و درخشان.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "آویز ۳۰ میلی‌متر · پشتی میله‌ای مطمئن",
    stones: "سنگ‌های سفید آزمایشگاهی و قطره‌های مرواریدی",
  },
  {
    slug: "fleuria-bloom-earrings",
    name: "گوشواره فلوریا بلوم",
    category: "earrings",
    price: 760,
    image: "/images/products/earrings-03.webp",
    imageAlt:
      "جفت گوشواره میخی طلای گل‌شکل با سنگ‌های روشن",
    shortDescription: "گوشواره‌های میخی گل‌شکل با مرکز روشن و درخشان.",
    description:
      "فلوریا بلوم فرم گل را در گوشواره‌های میخی ظریف بازآفرینی می‌کند و مرکز روشن هر گلبرگ، نور را به زیبایی بازتاب می‌دهد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "شکوفه ۲۰ میلی‌متر · پشتی میخی مطمئن",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "trefle-clover-earrings",
    name: "گوشواره شبدر ترفل",
    category: "earrings",
    price: 890,
    image: "/images/products/earrings-04.webp",
    imageAlt:
      "گوشواره آویز طلا به شکل شبدر با مرکز مینای روشن",
    shortDescription: "آویزهای شبدرشکل با مرکز مینای روشن.",
    description:
      "ترفِل مرکز شبدر با مینای روشن را در طلای براق قاب می‌کند و جزئیات طلایی کوچک، حرکت ملایمی به آویز می‌دهند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "آویز ۲۸ میلی‌متر · پشتی میله‌ای مطمئن",
    stones: "مرکزهای مینای روشن",
  },
  {
    slug: "torse-rope-bracelet",
    name: "دستبند طنابی تورس",
    category: "bracelets",
    price: 680,
    image: "/images/products/bracelet-01.webp",
    imageAlt: "دستبند طنابی طلای پیچ‌خورده روی پایه استوانه‌ای زیور",
    shortDescription: "طناب طلای پیچ‌خورده با بافتی نرم و پیوسته.",
    description:
      "تورس زنجیر طلای ظریف را به بافتی طنابی و پیوسته تبدیل می‌کند؛ فرمی انعطاف‌پذیر که به‌آرامی دور مچ می‌نشیند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق با پرداخت ساتن",
    dimensions: "قابل تنظیم ۱۶–۱۹ سانتی‌متر · عرض ۴ میلی‌متر",
    stones: "بدون سنگ",
  },
  {
    slug: "lattice-link-bracelet",
    name: "دستبند شبکه‌ای لتیس",
    category: "bracelets",
    price: 1150,
    image: "/images/products/bracelet-02.webp",
    imageAlt:
      "دستبند طلای هندسی شبکه‌ای با جزئیات الماسی کم‌رنگ",
    shortDescription: "الگوی هندسی با جزئیات الماسی روشن.",
    description:
      "لتیس خطوط متقاطع طلا را با جزئیات الماسی روشن در هم می‌آمیزد و الگویی هندسی، دقیق و مدرن می‌سازد.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "قابل تنظیم ۱۶–۱۹ سانتی‌متر · عرض ۶ میلی‌متر",
    stones: "سنگ‌های سفید آزمایشگاهی",
  },
  {
    slug: "trefle-charm-bracelet",
    name: "دستبند آویز ترفل",
    category: "bracelets",
    price: 920,
    image: "/images/products/bracelet-03.webp",
    imageAlt: "دستبند زنجیری طلا با سه آویز شبدرشکل",
    shortDescription: "زنجیر ظریف با سه آویز شبدرشکل.",
    description:
      "ترفِل سه آویز شبدرشکل را روی زنجیر طلای ظریف قرار می‌دهد؛ مرکزهای روشن، تضاد ملایمی با فلز براق می‌سازند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق با پرداخت ترکیبی",
    dimensions: "قابل تنظیم ۱۶–۱۹ سانتی‌متر · آویزهای ۱۸ میلی‌متر",
    stones: "مرکز آویزهای مینای روشن",
  },
  {
    slug: "saphir-line-bracelet",
    name: "دستبند خطی سافیر",
    category: "bracelets",
    price: 1240,
    image: "/images/products/bracelet-04.webp",
    imageAlt:
      "دستبند طلا با سنگ‌های بیضی آبی متناوب و جزئیات روشن",
    shortDescription: "ردیف سنگ‌های بیضی آبی با جزئیات روشن متناوب.",
    description:
      "سافیر سنگ‌های بیضی آبی را با جزئیات روشن متناوب در طول خط طلای ظریف جای می‌دهد و فرمی پیوسته و براق می‌آفریند.",
    material: "طلای زرد ۱۸ عیار",
    finish: "براق و صیقلی",
    dimensions: "قابل تنظیم ۱۶–۱۹ سانتی‌متر · عرض ۵ میلی‌متر",
    stones: "سنگ‌های بیضی آبی آزمایشگاهی · جزئیات سفید آزمایشگاهی",
  },
];

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug) {
  return products.filter((product) => product.category === slug);
}
