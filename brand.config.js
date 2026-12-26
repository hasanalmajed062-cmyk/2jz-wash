// إعدادات الهوية التجارية والباقات الافتراضية — افصل هذا الملف لإعادة استخدام النظام أو بيعه لمغسلة أخرى بسهولة
window.BRAND_CONFIG = {
  businessName: '2jz wash',
  appSubtitle: 'نظام الموظفين',
  instagramHandle: '2jz.bh',
  shopPhone: '+973 3897 4280',
  currency: 'BHD',
  currencyLabel: 'د.ب',
  whatsappCountryCode: '+973',
  localPhoneLength: 8,

  // الولاء الرقمي: 5 غسلات مدفوعة = الغسلة 6 مجانية
  loyaltyTarget: 6,
  reminderIdleDays: 14,

  // أحجام / أنواع المركبات الأساسية
  vehicleSizes: [
    { id: 'sedan', label: 'سيارة صالون', defaultPrice: 6.000 },
    { id: 'suv', label: 'جيب / SUV', defaultPrice: 7.500 },
    { id: 'motorcycle', label: 'دراجة نارية', defaultPrice: 3.000 }
  ],

  // الباقات والخدمات القابلة للتخصيص (بالدينار البحريني BHD)
  defaultServicePackages: [
    {
      id: 'pkg_quick',
      name: 'غسيل سريع خارجي',
      price: 6.000,
      prices: { sedan: 6.000, suv: 7.500, motorcycle: 3.000 }
    },
    {
      id: 'pkg_full',
      name: 'غسيل شامل (خارجي + داخلي)',
      price: 8.000,
      prices: { sedan: 8.000, suv: 9.500, motorcycle: 4.500 }
    },
    {
      id: 'pkg_vip',
      name: 'باقة VIP تلميع وحماية',
      price: 12.000,
      prices: { sedan: 12.000, suv: 14.000, motorcycle: 6.000 }
    },
    {
      id: 'pkg_mobile',
      name: 'غسيل ميداني عند العميل',
      price: 7.500,
      prices: { sedan: 7.500, suv: 9.000, motorcycle: 4.500 }
    }
  ],

  // الإضافات الافتراضية
  defaultAddons: [
    { id: 'cust', name: 'عند العميل', price: 1.500, only: '' },
    { id: 'in', name: 'غسيل داخلي', price: 2.000, only: '' },
    { id: 'chain', name: 'غسيل جنزير', price: 1.500, only: 'bike' }
  ],

  // قوالب الاشتراكات الافتراضية
  defaultPlans: [
    {
      id: 'p1',
      name: 'باقة صالون شهرية (4 غسلات)',
      price: 20.000,
      days: 30,
      washes: 4,
      benefits: '4 غسلات خارجية وداخلية\nأولوية في قائمة الانتظار'
    },
    {
      id: 'p2',
      name: 'باقة VIP غير محدودة',
      price: 38.000,
      days: 30,
      washes: 0,
      benefits: 'غسيل مفتوح طوال الشهر\nخدمة عند العميل مرة أسبوعياً'
    }
  ],

  // تصنيفات المصروفات
  expenseCategories: [
    { id: 'fuel', label: 'وقود' },
    { id: 'supplies', label: 'مواد ومنظفات' },
    { id: 'equipment', label: 'معدات وصيانة' },
    { id: 'marketing', label: 'تسويق وإعلانات' },
    { id: 'other', label: 'أخرى' }
  ],

  // قوالب رسائل الواتساب
  whatsappTemplates: {
    reminder14d: 'السلام عليكم {name}، اشتقنالك في {biz}! مر {days} يوم على آخر غسلة لمركبتك 🚗✨ احجز غسلتك الجاية الآن وحياك الله!',
    winBack: 'اشتقنالك في {biz}! لك خصم خاص في زيارتك الجاية 🧽✨'
  }
};
