// Single source for copy + images. Replace the Unsplash URLs with your own project photos later.
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const contact = {
  phone: "01228248732",
  whatsapp: "https://wa.me/201228248732",
  tel: "tel:+201228248732",
};

export const socials = [
  { name: "Instagram", href: "https://instagram.com/al_fanan_art" },
  { name: "TikTok", href: "https://tiktok.com/@al_fanan_art" },
  { name: "Facebook", href: "https://facebook.com/alfananart" },
  { name: "YouTube", href: "https://youtube.com/@alfananart" },
  { name: "Pinterest", href: "https://pinterest.com/Al_fanan_art" },
];

export const heroImage = u("photo-1432405972618-c60b0225b8f9", 2400);

export const stats = [
  { value: "25", label: "عامًا من الخبرة" },
  { value: "2800+", label: "مشروع منفّذ" },
  { value: "1763", label: "عميل" },
  { value: "5.0", label: "تقييم جوجل · 83 مراجعة" },
];

export const services = [
  { title: "شلالات صناعية ونوافير", desc: "صخري، ريفي، أو مودرن من الرخام — بمضخات وإضاءة مخفية.", img: "/images/marble-bowl-fountain.webp" },
  { title: "بحيرات صناعية", desc: "بحيرات بعزل كامل وفلترة، مع شلال أو جسر خشبي.", img: "/images/artificial-lake.png" },
  { title: "شلالات على حمامات السباحة", desc: "جدار مائي أو صخرة تصب في المسبح وتغيّر شكل الحديقة كلها.", img: u("photo-1600596542815-ffad4c1539a9", 1000) },
  { title: "برجولات منحوتة", desc: "أعمدة منحوتة كجذوع أشجار طبيعية.", img: u("photo-1600585154340-be6161a56a0c", 1000) },
  { title: "أكواخ وكهوف", desc: "جلسات خارجية بخصوصية كاملة، تُشكَّل يدويًا موقعيًا.", img: u("photo-1416879595882-3373a0480b5b", 1000) },
  { title: "شوايات وبار لاندسكيب", desc: "ركن شواء وبار كاونتر مدمج في التصميم، لا مُضاف عليه.", img: u("photo-1600566753190-17f0baa2a6c3", 1000) },
];

export type Category = "الكل" | "فيلات" | "مطاعم وكافيهات" | "حمامات سباحة" | "حدائق";
export const categories: Category[] = ["الكل", "فيلات", "حمامات سباحة", "مطاعم وكافيهات", "حدائق"];

export const projects: { title: string; place: string; cat: Exclude<Category, "الكل">; img: string; tall?: boolean }[] = [
  { title: "بار كاونتر على شكل سفينة", place: "كافيه خارجي", cat: "مطاعم وكافيهات", img: "/images/ship-bar-counter.webp", tall: true },
  { title: "نافورة أحواض رخام متدرجة", place: "لوبي فندق", cat: "مطاعم وكافيهات", img: "/images/marble-bowl-fountain.webp", tall: true },
  { title: "شلال صخري بجذوع أشجار", place: "مدخل فيلا", cat: "فيلات", img: "/images/rock-trunk-waterfall.webp", tall: true },
  { title: "شلال صخري على المسبح", place: "الشيخ زايد", cat: "حمامات سباحة", img: u("photo-1613490493576-7fde63acd811", 1200), tall: true },
  { title: "حديقة فيلا بشلال حائط", place: "التجمع الخامس", cat: "فيلات", img: u("photo-1564013799919-ab600027ffc6", 1200) },
  { title: "جلسة كافيه خارجية", place: "الساحل الشمالي", cat: "مطاعم وكافيهات", img: u("photo-1572331165267-854da2b10ccc", 1200) },
  { title: "بحيرة ومجرى مائي", place: "طريق مصر الإسماعيلية", cat: "حدائق", img: u("photo-1505843513577-22bb7d21e455", 1200), tall: true },
  { title: "مسبح بجدار مائي", place: "6 أكتوبر", cat: "حمامات سباحة", img: u("photo-1580587771525-78b9dba3b914", 1200) },
  { title: "ممر حديقة ونافورة", place: "العين السخنة", cat: "حدائق", img: u("photo-1598902108854-10e335adac99", 1200) },
  { title: "فيلا بلاندسكيب كامل", place: "مدينتي", cat: "فيلات", img: u("photo-1523217582562-09d0def993a6", 1200) },
];

export const steps = [
  { n: "01", title: "معاينة الموقع", desc: "نزور المكان، نقيس، ونسمع منك طريقة استخدامك للمساحة." },
  { n: "02", title: "تصميم وعرض سعر", desc: "تصور واضح للخامات والإضاءة والتكلفة قبل أي التزام." },
  { n: "03", title: "تنفيذ بأيدينا", desc: "فريقنا ينفّذ الصخر والنحت والمياه دون مقاولين من الباطن." },
  { n: "04", title: "تسليم وصيانة", desc: "نشغّل المنظومة معك ونتابع بعد التسليم." },
];

// From the current Google reviews widget. Add the rest of your 83 reviews here.
// Same Google Maps listing the old site links to. A direct "write a review" link (g.page/r/…/review) from Google Business Profile would open the review box straight away.
export const googleReviewUrl = "https://maps.google.com/?cid=12799016321373552062";
export const reviews = [
  { name: "كريم سعد", when: "منذ 4 أشهر", text: "عمل احترافي من الدرجة الأولى. النافورة تجمع بين الجمال والهندسة الدقيقة. راضي جداً." },
  { name: "أحمد محمد", when: "منذ أسبوع", text: "عمل رائع ومحترف جداً. جودة عالية وأسلوب فني لا مثيل له. أنصح الجميع بالتعامل مع الفنان." },
  { name: "سارة خالد", when: "منذ أسبوعين", text: "Love his work. High craftsmanship and artistic style. The fountain he installed is absolutely stunning." },
];

export const faqs = [
  { q: "هل تعملون في كل المحافظات؟", a: "نعم، ننفذ في القاهرة الكبرى والساحل والمحافظات حسب حجم المشروع." },
  { q: "كم يستغرق تنفيذ شلال؟", a: "من أسبوع إلى عدة أسابيع حسب الحجم والخامة. نحدد المدة بدقة بعد المعاينة." },
  { q: "هل المعاينة مجانية؟", a: "تواصل معنا على واتساب ونرتب المعاينة ونوضح التفاصيل." },
  { q: "هل تقدمون صيانة بعد التسليم؟", a: "نعم، نتابع المضخات والفلاتر والإضاءة بعد التسليم." },
];
