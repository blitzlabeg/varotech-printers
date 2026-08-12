export interface CatalogProduct {
  id: string
  name: string
  model: string
  category: string
  price: number
  oldPrice?: number
  condition: string
}

export const catalogProducts: CatalogProduct[] = [
  { id: "p1", name: "Xerox WorkCentre 5745", model: "ماكينة تصوير مستندات استعمال الخارج", category: "bw-copiers", price: 20000, condition: "استيراد استعمال الخارج" },
  { id: "p2", name: "Xerox WorkCentre 5875", model: "ماكينة تصوير مستندات استعمال الخارج", category: "bw-copiers", price: 32000, condition: "استيراد استعمال الخارج" },
  { id: "p3", name: "Ricoh Pro C5100", model: "ماكينة طباعة ديجيتال الوان استيراد استعمال الخارج", category: "color-digital", price: 60000, condition: "استيراد استعمال الخارج" },
  { id: "p4", name: "Ricoh Pro C7100", model: "ماكينة طباعة ديجيتال ألوان استيراد - 5 لون", category: "color-digital", price: 275000, condition: "استيراد استعمال الخارج" },
  { id: "p5", name: "Xerox WorkCentre 7830", model: "ماكينة تصوير مستندات الوان استيراد استعمال الخارج", category: "color-copiers", price: 16500, oldPrice: 18250, condition: "استيراد استعمال الخارج" },
  { id: "p6", name: "Xerox 700 Color Press", model: "ماكينة طباعة ديجيتال ألوان استيراد", category: "color-digital", price: 115000, oldPrice: 125000, condition: "استيراد استعمال الخارج" },
  { id: "p7", name: "Xerox Color 550", model: "ماكينة طباعة الاشعة الطبية استيراد استعمال الخارج", category: "medical", price: 85000, oldPrice: 95000, condition: "استيراد استعمال الخارج" },
  { id: "p8", name: "Oce TDS 400", model: "ماكينة لوحات هندسية ابيض و اسود - استيراد استعمال الخارج", category: "bw-plotters", price: 145000, condition: "استيراد استعمال الخارج" },
  { id: "p9", name: "HP Designjet T790", model: "ماكينة لوحات هندسية الوان استيراد استعمال الخارج", category: "color-plotters", price: 100000, condition: "استيراد استعمال الخارج" },
  { id: "p10", name: "Ricoh HQ7000", model: "ماكينة طباعة تصويرية استعمال الخارج", category: "reprographic", price: 85000, condition: "استيراد استعمال الخارج" },
  { id: "p11", name: "Xerox 3345", model: "طابعة متعددة الوظائف - استيراد", category: "bw-copiers", price: 9500, condition: "استيراد استعمال الخارج" },
  { id: "p12", name: "Xerox VersaLink B7025", model: "ماكينة تصوير مستندات ابيض واسود", category: "bw-copiers", price: 19500, condition: "جديد" },
  { id: "p13", name: "Xerox Altalink B8145", model: "ماكينة تصوير مستندات أبيض وأسود جديدة", category: "bw-copiers", price: 325000, condition: "جديد" },
  { id: "p14", name: "Ricoh M 2700", model: "ماكينة تصوير مستندات ابيض واسود جديدة", category: "bw-copiers", price: 95000, condition: "جديد" },
  { id: "p15", name: "Canon iR 1133", model: "ماكينة تصوير مستندات ابيض واسود جديدة", category: "bw-copiers", price: 30250, condition: "جديد" },
  { id: "p16", name: "Canon iR 2530", model: "ماكينة تصوير مستندات ابيض واسود جديدة", category: "bw-copiers", price: 124025, condition: "جديد" },
  { id: "p17", name: "Xerox Versant 4100", model: "ماكينة طباعة ديجيتال ألوان جديدة", category: "color-digital", price: 4490000, condition: "جديد" },
  { id: "p18", name: "Ricoh MP W6700", model: "ماكينة لوحات هندسية ابيض و اسود - جديدة", category: "bw-plotters", price: 2500000, condition: "جديد" },
  { id: "p19", name: "Ricoh MP 2014", model: "ماكينة تصوير مستندات ابيض واسود جديدة", category: "bw-copiers", price: 70000, condition: "جديد" },
  { id: "p20", name: "Konica Minolta AccurioPress C3080", model: "ماكينة طباعة ديجيتال الوان - جديدة", category: "color-digital", price: 998250, condition: "جديد" },
  { id: "p21", name: "Ricoh IM C3000", model: "ماكينة تصوير مستندات الوان جديدة", category: "color-copiers", price: 357500, condition: "جديد" },
]

export const productCategories = [
  "ماكينات تصوير مستندات ابيض واسود",
  "ماكينات تصوير مستندات الوان",
  "ماكينات طباعة ديجيتال الوان",
  "ماكينات طباعة ديجيتال - ابيض و اسود",
  "ماكينات لوحات هندسية ابيض واسود",
  "ماكينات لوحات هندسية الوان",
  "ماكينات طباعة تصويرية",
  "ماكينات طباعة الاشعة الطبية",
  "طابعات إنكجيت (بأحبار سائلة)",
  "ماكينات ما بعد الطباعة",
  "بلوتر اوت دور Outdoor Plotter",
  "IT Solutions - Computer - Laptop",
  "أجهزة كهربائية - تكييفات",
]

export const sparePartsCategories = [
  "قطع غيار ماكينات تصوير مستندات ابيض واسود",
  "قطع غيار ماكينات تصوير مستندات الوان",
  "قطع غيار ماكينات طباعة ديجيتال الوان",
  "قطع غيار ماكينات طباعة ديجيتال ابيض واسود",
  "قطع غيار ماكينات لوحات هندسية ابيض واسود",
  "قطع غيار ماكينات لوحات هندسية الوان",
  "قطع غيار ماكينات طباعة تصويرية",
]

export const inkCategories = [
  "احبار ماكينات تصوير مستندات ابيض واسود",
  "احبار ماكينات تصوير مستندات الوان",
  "احبار ماكينات طباعة ديجيتال ابيض واسود",
  "احبار ماكينات طباعة ديجيتال الوان",
  "احبار ماكينات لوحات هندسية ابيض واسود",
  "احبار ماكينات لوحات هندسية الوان",
  "احبار ماكينات طباعة تصويرية",
]

export const branches = [
  { name: "مدينة نصر - القاهرة", address: "7 شارع حسن إبراهيم حسن، متفرع من ش حسنين هيكل، متفرع من ش عباس العقاد - مدينة نصر - القاهرة", phone: "+201101017272", landline: "0226721840" },
  { name: "فرع الهرم - الجيزة", address: "190و مكرر البوابه الثالثة (الثانيه القديمه) بوابه خفرع - حدائق الأهرام - الجيزة", phone: "+201101017272", landline: "0233741377" },
  { name: "سموحة - الأسكندرية", address: "60 شارع 3 متفرع من شارع أسماعيل سرى، عمارة الجهاز المركزى للمحاسبات - سموحة - الأسكندرية", phone: "+201101017272", landline: "034252158" },
]

export const articles = [
  { title: "اكتشف القوة الانتاجية لماكينة الطباعة الديجيتال Xerox J75", date: "09 Aug" },
  { title: "متى يصبح إصلاح طابعتك القديمة إهداراً صريحاً لأموال شركتك؟", date: "08 Aug" },
]

export const news = [
  { title: "تهنئة بمناسبة عيد الأضحى المبارك - كل عام وأنتم بخير من أسرة الأنصار جروب", date: "25 May" },
  { title: "لبيك اللهم لبيك: كيف نستثمر أجمل أيام الدنيا ونخطط لبركة الرزق والعمل؟", date: "19 May" },
]

export const afterSalesServices = [
  { icon: "🔧", title: "الدعم الفنى", desc: "دعم فني متخصص لحل جميع المشاكل التقنية" },
  { icon: "💬", title: "الشكاوى و الأقتراحات", desc: "قنوات مخصصة لاستقبال الشكاوى والمقترحات" },
  { icon: "⚠️", title: "بلاغات الأعطال", desc: "استقبال بلاغات الأعطال وسرعة الاستجابة" },
  { icon: "📖", title: "سيرفيس مانوال", desc: "أدلة الخدمة والصيانة لجميع الماكينات" },
]

export const WHATSAPP_NUMBER = "201101017272"

export function formatPrice(price: number): string {
  return price.toLocaleString("ar-EG") + " ج.م"
}
