/* ==========================================================
   Artabin Full-Site Bilingual Engine (FA / EN)
   Instant lossless toggle with RTL/LTR flip & localStorage persistence.
   ========================================================== */

(function () {
  const STORAGE_KEY = 'artabin_lang';

  /* Exact phrase dictionary (FA -> EN). Longer strings first during fallback pass. */
  const DICT = {
    // Brand & Nav
    'آرتابین': 'Artabin',
    'بازارگاه فلزات': 'Metals Marketplace',
    'بازارگاه آنلاین فلزات': 'Online Metals Marketplace',
    'بازارگاه آنلاین خرید و فروش فلزات': 'Online B2B Metals Trading Marketplace',
    'درباره ما': 'About Us',
    'فعالان بازارگاه': 'Market Participants',
    'خدمات ما': 'Services',
    'محصولات': 'Products',
    'داده‌های بازار': 'Market Data',
    'وبلاگ': 'Blog',
    'آرتابین تاک': 'Artabin Talk',
    'مجله آرتابین': 'Artabin Magazine',
    'سوالات متداول': 'FAQ',
    'سوالات متداول (FAQ)': 'FAQ',
    'حریم خصوصی': 'Privacy',
    'تماس با ما': 'Contact',
    'ورود به بازارگاه': 'Enter Marketplace',
    'بازگشت به وبلاگ': 'Back to Blog',
    'بازگشت به صفحه اصلی': 'Back to Home',
    'بازگشت به صفحه اصلی وبلاگ': 'Back to Blog Home',
    'صفحه اصلی': 'Home',
    'دسترسی سریع': 'Quick Links',
    'رسانه آرتابین': 'Artabin Media',
    'حقوقی و تماس': 'Legal & Contact',
    'بستن منو': 'Close menu',
    'باز کردن منو': 'Open menu',

    // Hero Slider (RFQ -> Delivery)
    'بازارگاه آنلاین خرید و فروش فلزات آرتابین': 'Artabin Online Metals Trading Marketplace',
    'چرخه کامل معامله از': 'Complete Deal Lifecycle from',
    'RFQ تا Delivery': 'RFQ to Delivery',
    '۰۱ · RFQ': '01 · RFQ',
    'ثبت استعلام خرید': 'Submit RFQ',
    '۰۲ · Negotiation': '02 · Negotiation',
    'مذاکره اختصاصی': 'Digital Negotiation',
    '۰۳ · Financing': '03 · Financing',
    'تامین مالی و اعتبار': 'Credit & Financing',
    '۰۴ · Inspection': '04 · Inspection',
    'بازرسی و کیفیت': 'Physical Inspection',
    '۰۵ · Warehousing': '05 · Warehousing',
    'انبار و رسید': 'Warehousing & Receipt',
    '۰۶ · Delivery': '06 · Delivery',
    'لجستیک و تحویل': 'Logistics & Delivery',
    'احراز هویت تا Delivery': 'Verification to Delivery',
    '۰۱ · Verification': '01 · Verification',
    'احراز هویت': 'Verification',
    '۰۲ · RFQ': '02 · RFQ',
    '۰۳ · Negotiation': '03 · Negotiation',
    '۰۴ · Financing': '04 · Financing',
    '۰۵ · Inspection': '05 · Inspection',
    '۰۶ · Warehousing': '06 · Warehousing',
    '۰۷ · Delivery': '07 · Delivery',
    'مرحله ۱ از ۷ · Verification': 'Step 1 of 7 · Verification',
    'مرحله ۲ از ۷ · RFQ': 'Step 2 of 7 · RFQ',
    'مرحله ۳ از ۷ · Negotiation': 'Step 3 of 7 · Negotiation',
    'مرحله ۴ از ۷ · Financing': 'Step 4 of 7 · Financing',
    'مرحله ۵ از ۷ · Inspection': 'Step 5 of 7 · Inspection',
    'مرحله ۶ از ۷ · Warehousing': 'Step 6 of 7 · Warehousing',
    'مرحله ۷ از ۷ · Delivery': 'Step 7 of 7 · Delivery',
    'احراز هویت و اعتبارسنجی · #KYC-1405-018': 'KYC / KYB Verification · #KYC-1405-018',
    'تاییدشده · پروفایل ۳۶۰': 'Verified · 360° Profile',
    'هویت حقیقی / حقوقی': 'Individual / Corporate ID',
    'بررسی کد ملی و شناسه': 'National & Legal ID Check',
    'تطبیق با مستندات رسمی': 'Matched with official records',
    'کد اقتصادی و روزنامه': 'Tax ID & Official Gazette',
    'اعتبارسنجی مجوز فعالیت': 'Trade License Validation',
    'تایید صاحبان امضای مجاز': 'Authorized signatories verified',
    'نقش در بازارگاه': 'Marketplace Role',
    'خریدار / فروشنده / همکار': 'Buyer / Seller / Partner',
    'سطح دسترسی تعریف‌شده': 'Role-based permissions set',
    'وضعیت حساب کاربری': 'Account Status',
    '· مجاز به ثبت درخواست خرید (RFQ) و ورود به اتاق معامله': '· Authorized to submit RFQs & enter the Trading Room',
    'آماده شروع معامله': 'Ready to Trade',
    'احراز هویت و تشکیل پروفایل ۳۶۰ اختصاصی': 'Identity Verification & Dedicated 360° Profile',
    'پیش از ثبت هرگونه درخواست خرید، هویت حقیقی یا حقوقی، مجوزها و سطح دسترسی طرفین احراز و تایید می‌شود.': 'Before submitting any RFQ, corporate/individual identity, licenses, and role-based permissions are verified and approved.',
    'ورود و احراز هویت ←': 'Sign In & Verify →',
    'ثبت دقیق درخواست خرید و استعلام (RFQ)': 'Structured Request for Quotation (RFQ)',
    'ثبت آنلاین کد کالا، سایز، تعداد رشته، پوشش و تناژ مورد نیاز در سامانه بازارگاه.': 'Submit exact SKU code, diameter, strand count, coating, and tonnage online.',
    'مشاهده کاتالوگ مس ←': 'Explore Copper Catalog →',
    'مذاکره اختصاصی در بستر سامانه دیجیتال': 'Dedicated Negotiation on Digital Platform',
    'بررسی و مقایسه آنلاین پیشنهادها و ثبت تاریخچه مذاکرات در کانال امن سامانه.': 'Compare verified offers and log negotiation terms in a secure digital channel.',
    'آشنایی با اتاق معامله ←': 'Explore Trading Room →',
    'تامین مالی با ابزارهای دیجیتال': 'Digital Financing & Credit Tools',
    'مدیریت اعتبار، تسهیل سرمایه در گردش و پیگیری وضعیت مالی از طریق ابزارهای دیجیتال همکار.': 'Manage credit limits, working capital, and payments via digital financing partners.',
    'سامانه تامین مالی ←': 'Financing Platform →',
    'بازرسی فیزیکی کالا، بسته‌بندی و اسناد تحویل': 'Physical Cargo, Packaging & Document Inspection',
    'بررسی حضوری بازرس، کنترل کیفیت و بسته‌بندی، تطبیق اسناد و مدارک و تایید جنس تحویلی.': 'On-site inspection of cargo, packaging, shipping documents, and delivered goods.',
    'خدمات بازرسی ←': 'Inspection Services →',
    'انبارش محصولات فلزی و به‌ویژه مس': 'Metals & Copper Warehousing',
    'نگهداری استاندارد بسته‌های کاتد، مفتول و سیم مس در انبارهای تاییدشده با رسید دیجیتال.': 'Secure storage of copper cathodes, rods, and wires with verified warehouse receipts.',
    'خدمات انبار و کارتابل ←': 'Warehouse & Cartable →',
    'لجستیک، رهگیری و تحویل نهایی (Delivery)': 'Freight Logistics & Final Delivery',
    'برنامه‌ریزی ناوگان حمل، رهگیری مسیر تا انبار خریدار و نهایی‌سازی بی‌دردسر تسویه و تحویل.': 'Scheduled truck freight, shipment tracking to destination, and smooth final delivery.',
    'ورود به بازارگاه ←': 'Enter Marketplace →',
    '(عکس واقعی: Wikimedia Commons)': '(Real photo: Wikimedia Commons)',

    // Bespoke Product UI Slider Mockups (v17)
    'درخواست خرید · #RFQ-1405-418': 'Purchase Request · #RFQ-1405-418',
    'ثبت استاندارد': 'Standardized',
    'کد کالا / محصول': 'SKU / Product',
    '33001 · مفتول مس 8mm': '33001 · Copper Rod 8mm',
    'گروه: مفتول مس (Cu-ETP)': 'Group: Copper Rod (Cu-ETP)',
    'پوشش و استاندارد': 'Coating & Standard',
    'بدون پوشش / کلاف': 'Bare / Industrial Coil',
    'گواهی آنالیز الزامی': 'Analysis cert. required',
    'مقدار و محل تحویل': 'Quantity & Delivery',
    '۲۵ تن · انبار تهران': '25 MT · Tehran Hub',
    'تحویل: ۷ روز کاری': 'Lead time: 7 business days',
    '33260': '33260',
    '· سیم تابیده قلع‌اندود 120 mm² (37 رشته)': '· Tinned Stranded 120 mm² (37 strands)',
    'آماده ارسال به میز فروش': 'Ready for Sell Desk',
    'اتاق معامله · مقایسه پیشنهادهای تاییدشده': 'Trading Room · Compare Verified Offers',
    'کانال امن و محرمانه': 'Secure & Private',
    'تامین‌کننده A': 'Supplier A',
    '· تحویل ۵ روزه · بازرسی مستقل': '· 5-day delivery · Independent inspection',
    'پیشنهاد برگزیده': 'Top Offer',
    'تامین‌کننده B': 'Supplier B',
    '· تحویل ۸ روزه · تسویه مرحله‌ای': '· 8-day delivery · Milestone settlement',
    'در حال مذاکره': 'Negotiating',
    'تامین‌کننده C': 'Supplier C',
    '· تحویل ۱۲ روزه · انبار اصفهان': '· 12-day delivery · Isfahan hub',
    'آرشیو شده': 'Archived',
    'تامین مالی و مدیریت اعتبار معامله': 'Deal Financing & Credit Management',
    'تایید اعتباری': 'Credit Approved',
    'سقف اعتبار فعال پرونده': 'Active Credit Coverage',
    '۷۵٪ پوشش اعتباری معامله': '75% Deal Credit Coverage',
    'بر پایه پروفایل ۳۶۰ و رسید انبار دیجیتال': 'Backed by 360° profile & digital receipt',
    'ابزارهای مالی فعال': 'Active Financial Tools',
    'تسویه مرحله‌ای · RWA': 'Milestone Settlement · RWA',
    'مدیریت سرمایه در گردش و خزانه': 'Working capital & treasury control',
    'چک‌لیست بازرسی فیزیکی کالا و اسناد': 'Physical Cargo & Document Inspection',
    'تایید‌شده توسط بازرس': 'Inspector Verified',
    'تطبیق بسته‌بندی، کلاف و برچسب‌گذاری': 'Packaging, coil & labeling check',
    '✓ تایید': '✓ Verified',
    'توزین باسکول و تطابق وزن تحویلی': 'Weighbridge & delivered weight check',
    'کنترل مدارک، فاکتور و گواهی کیفیت': 'Docs, invoice & quality cert. check',
    'گزارش رسمی بازرسی': 'Official Inspection Report',
    'بارگذاری‌شده در کارتابل متمرکز معامله': 'Uploaded to centralized deal cartable',
    'موجودی انبارش محصولات مس · #WR-1405-092': 'Copper Warehouse Stock · #WR-1405-092',
    'رسید انبار صادر شد': 'Receipt Issued',
    'بسته‌های کاتد مس': 'Copper Cathode Bundles',
    '۴۲ تن · سوله A2': '42 MT · Bay A2',
    'بسته‌بندی تسمه‌کشی‌شده': 'Strapped bundles',
    'کلاف مفتول 8mm': 'Copper Rod Coils 8mm',
    '۲۸ تن · سوله B1': '28 MT · Bay B1',
    'آماده بارگیری': 'Ready to load',
    'قرقره سیم و هادی': 'Wire & Conductor Reels',
    '۱۵ تن · سوله C4': '15 MT · Bay C4',
    'کنترل رطوبت ✓': 'Humidity checked ✓',
    'اعزام ناوگان و رهگیری حمل · #DLV-883': 'Fleet Dispatch & Freight Tracking · #DLV-883',
    'در حال ارسال': 'In Transit',
    'مشخصات محموله': 'Shipment Details',
    'تریلی کفی · کلاف و بسته مس': 'Flatbed Truck · Copper Coils & Bundles',
    'بارنامه دیجیتال و بیمه حمل فعال': 'Digital BoL & cargo insurance active',
    'وضعیت تحویل': 'Delivery Status',
    '۷۵٪ مسیر طی شده': '75% Route Completed',
    'هماهنگ با انبار مقصد': 'Synced with destination warehouse',
    'مبدا (انبار مرجع)': 'Origin (Hub)',
    'بارگیری شد ✓': 'Loaded ✓',
    'مقصد (کارخانه خریدار)': 'Destination (Buyer Plant)',
    'تحویل نهایی': 'Final Delivery',

    // Blended v2 Landing Sections (Problem, 4-Phase Flow, 5-Step Onboarding)
    'مسئله اصلی بازار فلزات': 'The Core Market Problem',
    'اطلاعات معامله کم نیست؛ فقط هیچ‌وقت یک‌جا نیست.': 'There is no shortage of deal data—it is just never in one place.',
    'استعلام، مذاکره، پیش‌فاکتور، اسناد پرداخت و پیگیری تحویل میان تماس، پیام‌رسان، ایمیل، فایل و ERP پخش است و تیم‌ها تصویر مشترکی از وضعیت معامله ندارند.': 'RFQs, negotiations, proforma invoices, payment docs, and delivery tracking are scattered across calls, chats, emails, spreadsheets, and ERP systems.',
    'امروز: پراکنده و وابسته به افراد': 'Today: Scattered & People-Dependent',
    'تصمیم‌گیری و پیگیری میان ابزارهای جدا از هم می‌چرخد و حافظه معامله گم می‌شود.': 'Decisions bounce across disconnected tools and deal memory gets lost.',
    'تماس تلفنی': 'Phone Calls',
    'پیام‌رسان': 'Messaging Apps',
    'ایمیل': 'Email',
    'فایل اکسل': 'Excel Files',
    'اسناد پرداخت': 'Payment Docs',
    'اسناد حمل': 'Shipping Docs',
    'اطلاعات وابسته به افراد': 'Individual Knowledge',
    'با آرتابین: یک پروندهٔ مشترک': 'With Artabin: One Shared File',
    'آرتابین در کنار ERP و سیستم‌های موجود کار می‌کند و کل معامله را در یک مسیر قابل دفاع یکپارچه می‌سازد.': 'Artabin works alongside your existing ERP—unifying every deal inside one auditable workflow.',
    'رابطه و احراز': 'Identity & Relation',
    'پیشنهاد و RFQ': 'RFQ & Quotes',
    'سفارش رسمی': 'Formal Order',
    'اسناد و بازرسی': 'Docs & Inspection',
    'پرداخت و اعتبار': 'Payment & Credit',
    'تحویل و لجستیک': 'Delivery & Freight',
    'مسیر اجرایی معامله': 'End-to-End Deal Flow',
    'یک معامله را از اول تا آخر دنبال کنید.': 'Follow a deal from start to finish.',
    'چهار فاز و یک پروندهٔ مشترک؛ نمونهٔ جریان معاملهٔ محصولات پایهٔ مس (انواع سیم، مفتول و هادی) از احراز طرفین تا تحویل و تسویه.': 'Four phases in one shared file for copper products (wire, rod, conductor)—from verification to final delivery.',
    'فاز ۰۱ · هویت و نقش': 'Phase 01 · Identity',
    'ورود، احراز و رابطه': 'Onboarding & Trust',
    'احراز شرکت و نماینده مجاز، تعریف نقش‌ها و انتقال شناخت طرف تجاری از ذهن افراد به پروفایل سازمانی.': 'Verify companies and authorized reps, define roles, and move relationship memory into org profiles.',
    'فاز ۰۲ · نیاز و استعلام': 'Phase 02 · RFQ',
    'کالا، نیاز و RFQ': 'Catalog, Need & RFQ',
    'ثبت نیاز با کد استاندارد کاتالوگ مس و فهرست کوتاه تأمین‌کنندگان بر اساس انطباق فنی و اعتبار.': 'Post specs using standardized copper SKU codes and shortlist verified suppliers.',
    'فاز ۰۳ · مذاکره': 'Phase 03 · Quote',
    'پیشنهاد، مذاکره و سفارش': 'Quote, Negotiate & Order',
    'مقایسه پیشنهادها در قالب واحد، ثبت نسخه‌دار شرایط و تبدیل توافق معتبر به سفارش رسمی.': 'Compare quotes side-by-side, version every change, and convert approved terms into an order.',
    'فاز ۰۴ · اجرا و تسویه': 'Phase 04 · Execution',
    'اسناد، پرداخت و تحویل': 'Docs, Payment & Delivery',
    'قرارداد، پرداخت، گواهی کیفیت (COA)، بازرسی و حمل در همان پرونده تا تحویل نهایی و تصمیم بعدی.': 'Contracts, payments, COA certificates, inspection, and freight stay linked inside the same file.',
    'شروع همکاری سازمانی': 'Enterprise Onboarding',
    'با یک جریان واقعی معامله شروع کنید، نه با پیاده‌سازی فرسایشی.': 'Start with one real trade flow—not an exhausting rollout.',
    'یک سناریوی مشخص خرید یا فروش مبنا قرار می‌گیرد؛ نقش‌ها، داده‌ها و فرایند دقیقاً با ساختار تجاری شما تنظیم می‌شود و نقش بروکر حذف نمی‌شود.': 'One concrete buy or sell scenario becomes your baseline; roles and data fit your business without removing brokers.',
    'تعریف جریان واقعی': 'Map Real Workflow',
    'یک سناریو، مراحل، استثناها و نقاط تصمیم.': 'One scenario, steps, exceptions, and approval points.',
    'نقش‌ها و دسترسی': 'Roles & Access',
    'کاربران، نمایندگان مجاز و حدود اختیار.': 'Users, authorized reps, and approval limits.',
    'ساختاردهی داده': 'Structure Data',
    'مشخصات کالا، کدگذاری و شرایط تجاری.': 'Product specs, SKU coding, and commercial terms.',
    'اتصال به سیستم‌ها': 'Connect Systems',
    'تبادل داده با ERP، مالی، تأمین و دادهٔ قیمت.': 'Integrate with ERP, finance, supply, and price data.',
    'راه‌اندازی نخستین فرایند': 'Launch First Deal',
    'اجرای واقعی، آموزش تیم و بازخورد.': 'Live execution, team onboarding, and iteration.',

    // Blog Section
    'آرشیو مقالات و تحلیل‌ها': 'Articles & Insights Archive',
    'وبلاگ تخصصی آرتابین': 'Artabin Insights Blog',
    'جستجو در مقالات (مس، بازرسی، اعتبار...)': 'Search articles (copper, inspection, credit...)',
    'همه مقالات': 'All Articles',
    'تحلیل بازار و قیمت': 'Market & Price Analysis',
    'تامین مالی و اعتبار': 'Financing & Credit',
    'تامین مالی': 'Financing',
    'بازرسی و کیفیت': 'Inspection & Quality',
    'لجستیک و انبار': 'Logistics & Warehousing',
    'اتاق معامله': 'Trading Room',
    'تاریخچه و مستندات': 'History & Archives',
    'مقاله‌ای با این فیلتر یا عبارت جستجو پیدا نشد.': 'No articles matched your filter or search query.',
    'نمایش همه مقالات': 'Show All Articles',
    'مطالعه مقاله ←': 'Read Article →',
    'مطالعه ←': 'Read →',

    // Dual Editorial Band (Artabin Talk)
    'پادکست و ویدیوکست تخصصی': 'Audio & Video Series',
    'گفتگوهای صمیمی، بی‌پرده و تاریخی با خریداران، فروشندگان و مدیران مالی صنعت فلزات؛ کالبدشکافی معامله واقعی، ریسک چک و اعتبار، نوسان ارز، کدینگ و بستر امن معامله.': 'Candid, historically grounded conversations with buyers, sellers, and finance leads—dissecting real deals, check credit risk, FX volatility, SKU coding, and secure trading.',
    'روایت‌های مستند از تاریخ معامله تا ابزارهای امروز': 'Documented arcs from trade history to modern tools',
    '۱۲ قسمت تخصصی در قالب پادکست (صوتی) و ویدیوکست (تصویری)': '12 episodes in podcast (audio) & videocast (video)',
    'هر قسمت با یک معیار عملی برای مدیر خرید، فروش و مالی': 'Every episode closes with one practical decision rule',
    'ایمیل برای اطلاع از انتشار قسمت جدید': 'Email for new episode alerts',
    'ایمیل برای دریافت شماره‌های ماهانه مجله': 'Email for monthly magazine issues',
    'نشانی ایمیل برای مجله': 'Email address for magazine subscription',
    'عضویت در مجله': 'Subscribe to Magazine',
    'اطلاع‌رسانی قسمت جدید': 'Notify Me',
    'مشاهده همه قسمت‌های آرتابین تاک ←': 'Explore All Artabin Talk Episodes →',
    'هر هفته یک جمع‌بندی کوتاه، دقیق و قابل‌اتکا از مهم‌ترین تحرکات قیمتی، حجم معاملات، تغییر سیاست‌های گمرکی و شاخص‌های کلیدی زنجیره فلزات مستقیم در ایمیل شما.': 'Every week, a concise briefing on metals market shifts, trade liquidity, and real transaction insights delivered to your inbox.',
    'خلاصه روند فلزات پایه و مقاطع فولادی': 'Base metals & steel trend summary',
    'سیگنال‌های عرضه و تقاضا و موجودی انبارها': 'Supply, demand & inventory signals',
    'یادداشت کوتاه کارشناسان میز خرید و فروش': 'Short notes from trading desk analysts',
    'نشانی ایمیل سازمانی یا شخصی شما': 'Your work or personal email address',
    'عضویت رایگان': 'Subscribe Free',
    'مشاهده آرشیو شماره‌های آرتابین تاک ←': 'Browse Artabin Talk Archive →',
    'نشریه تحلیلی ماهانه': 'Monthly Analytical Magazine',
    'پرونده‌های عمیق، گفت‌وگو با مدیران صنعت، بررسی فناوری‌های بازرسی کیفیت و گزارش‌های میدانی از لجستیک و تامین مالی بازارگاه.': 'In-depth features, executive interviews, quality inspection standards, and field reports on logistics and financing.',
    'مشاهده شماره‌های مجله ←': 'Browse Magazine Issues →',
    'شماره ۰۷ · زمستان ۱۴۰۵': 'Issue 07 · Winter 2026',
    'گذار دیجیتال در تجارت فلزات': 'Digital Shift in Metals Trade',
    'پرونده ویژه: از پروفایل ۳۶۰ تا انبارداری هوشمند': 'Feature: From 360° Profiles to Smart Warehousing',

    // Stakeholders
    'ذینفعان حقیقی و حقوقی': 'Individual & Corporate Stakeholders',
    'بازیگران اصلی بازارگاه آرتابین': 'Core Players in the Artabin Ecosystem',
    'یک اکوسیستم متصل که تمام حلقه‌های زنجیره ارزش فلزات را در یک فضای امن، شفاف و استاندارد به هم پیوند می‌دهد.': 'A connected ecosystem uniting every link in the metals value chain inside one secure, transparent workspace.',
    'فروشندگان': 'Sellers',
    'تولیدکنندگان، کارخانه‌ها و بازرگانان دارای موجودی تاییدشده با دسترسی مستقیم به میز فروش.': 'Producers, mills, and traders with verified inventory and direct access to the sell desk.',
    'خریداران': 'Buyers',
    'صنایع مصرف‌کننده، پیمانکاران و خریداران عمده با امکان استعلام سریع، مقایسه و مذاکره اختصاصی.': 'Industrial consumers, contractors, and bulk buyers comparing offers with dedicated negotiation.',
    'تامین‌کنندگان مالی': 'Financiers',
    'بازوهای اعتباری، بانک‌ها و زیرساخت‌های مالی دارایی‌محور برای تامین سرمایه در گردش، مدیریت خزانه و پوشش ریسک معامله.': 'Credit arms, banks, and asset-backed financial platforms supporting working capital and treasury.',
    'شرکت‌های بازرسی مستقل جهت تایید مشخصات فنی، آنالیز شیمیایی، وزن و صدور گواهی کیفیت.': 'Independent inspectors verifying technical specs, packaging, weight, and quality certificates.',
    'لجستیک': 'Logistics',
    'ناوگان و شرکت‌های حمل‌ونقل برای برنامه‌ریزی بارگیری، رهگیری محموله و تحویل ایمن.': 'Freight carriers managing dispatch, cargo tracking, and safe delivery to destination.',
    'انبار': 'Warehousing',
    'انبارهای عمومی و اختصاصی با ثبت موجودی، رسید انبار معتبر و مدیریت تحویل کالا.': 'Verified public and private warehouses issuing trusted warehouse receipts and stock control.',

    // Services (3x3 Grid)
    'زیرساخت و ابزارهای معاملاتی': 'Infrastructure & Trading Tools',
    'خدمات یکپارچه بازارگاه': 'Integrated Marketplace Services',
    'مشاهده صفحه خدمات ←': 'View All Services →',
    'اتاق معامله شامل میز خرید و فروش': 'Trading Room (Buy & Sell Desks)',
    'محیط تخصصی کشف قیمت، ثبت درخواست خرید و عرضه، تطبیق سفارش‌ها و نهایی‌سازی معامله در لحظه.': 'Price discovery, RFQ/offer posting, order matching, and deal closing in one place.',
    'ورود به اتاق معامله': 'Enter Trading Room',
    'داده‌های به‌روز قیمت و روندهای بازار': 'Live Price Data & Market Trends',
    'نمودارهای تاریخی، شاخص‌های مرجع، هوش بازار فلزات پایه و گزارش‌های تحلیلی برای تصمیم‌گیری دقیق‌تر.': 'Historical charts, reference benchmarks, base metals intelligence, and analytical reports.',
    'دسترسی به سامانه داده‌های بازار': 'Open Market Data Platform',
    'ورود به سامانه داده‌های بازار': 'Open Market Data Platform',
    'تامین مالی و بازوهای اعتباری': 'Financing & Credit Arms',
    'تامین مالی از طریق بازوهای اعتباری و همکار': 'Financing via Partner Credit Arms',
    'زیرساخت دیجیتال و جعبه‌ابزار مالی دارایی‌محور برای تامین مالی زنجیره‌ای، مدیریت سرمایه در گردش، توکن‌سازی دارایی‌های واقعی (RWA) و مدیریت خزانه.': 'Asset-backed digital tools for supply chain finance, working capital, RWA tokenization, and treasury.',
    'دسترسی به سامانه تامین مالی': 'Open Financing Platform',
    'ورود به سامانه تامین مالی': 'Open Financing Platform',
    'پروفایل ۳۶۰ اختصاصی': 'Dedicated 360° Profile',
    'تصویر کامل از اعتبار، سوابق معاملاتی، گواهی‌ها و ظرفیت عملیاتی هر ذینفع.': 'Unified view of credibility, trade history, certificates, and operational capacity.',
    'مکاتبه و مذاکره اختصاصی': 'Private Negotiation & Messaging',
    'کانال امن برای تبادل شرایط تجاری، پیش‌فاکتور و ثبت تاریخچه مذاکرات هر معامله.': 'Secure channel for commercial terms, proforma invoices, and auditable negotiation logs.',
    'خدمات بازرسی و کیفیت': 'Inspection & Quality Services',
    'هماهنگی نمونه‌برداری، آنالیز و صدور گزارش استاندارد پیش از تسویه و حمل.': 'On-site inspection, sampling, packaging checks, and certificates prior to dispatch.',
    'خدمات لجستیک و انبار': 'Logistics & Warehousing',
    'رزرو حمل، نگهداری در انبارهای تاییدشده و رهگیری شفاف تا مقصد نهایی.': 'Freight booking, verified copper storage, and end-to-end shipment tracking.',
    'کانال‌های ارتباطی یکپارچه': 'Unified Communication Channels',
    'اعلان‌های هوشمند، پیام‌رسانی ساختاریافته و دسترسی سریع به تیم پشتیبانی.': 'Smart notifications, structured messaging, and rapid access to specialist support.',
    'کارتابل و پوشه متمرکز معاملات': 'Centralized Deal Cartable',
    'آرشیو منظم تمام اسناد، قراردادها، بارنامه‌ها، رسیدها و گواهی‌های بازرسی در یک پوشه.': 'All contracts, bills of lading, receipts, and inspection reports organized in one folder.',

    // Products Strip & CTA
    'دسته‌بندی محصولات': 'Product Categories',
    'محصولات پایه مس در بازارگاه': 'Copper-Based Products on Artabin',
    'انواع مفتول مسی (Cu-ETP / Cu-OF)': 'Copper Rods (Cu-ETP / Cu-OF)',
    'سیم مس آنیل‌شده و سخت': 'Annealed & Hard Copper Wire',
    'سیم مس لاکی و قلع‌اندود': 'Enameled & Tinned Copper Wire',
    'هادی مسی هم‌مرکز تابیده': 'Concentric Stranded Conductors',
    'هادی انعطاف‌پذیر و ارت': 'Flexible & Earthing Conductors',
    'شینه و تسمه مسی': 'Copper Busbars & Strips',
    'آماده ورود به بازارگاه آرتابین هستید؟': 'Ready to Enter the Artabin Marketplace?',
    'به شبکه فروشندگان، خریداران، تامین‌کنندگان مالی، بازرسان، لجستیک و انبارهای تاییدشده بپیوندید.': 'Join verified sellers, buyers, financiers, inspectors, carriers, and warehouses.',
    'درخواست دمو و مشاوره': 'Request Demo & Advisory',
    'بستر تخصصی تجارت شفاف فلزات با محوریت داده، امنیت مالی، بازرسی استاندارد و مدیریت یکپارچه لجستیک و انبار.': 'A specialized B2B metals trading platform built on transparency, financing, quality inspection, and integrated logistics.',

    // Products Catalog Page
    'کاتالوگ محصولات پایه': 'Copper Products Catalog:',
    'مس': 'Copper',
    'ورود به جدول فیلتر پیشرفته': 'Explore Filterable Catalog',
    'داده‌های قیمت (پلنزا)': 'Market Data',
    'همه گروه‌ها': 'All Groups',
    'مفتول مس': 'Copper Rod',
    'تک رشته': 'Single Wire',
    'افشان کلاس 5': 'Flexible Class 5',
    'نیمه افشان کلاس 2': 'Semi-Flex Class 2',
    'مولتی وایری': 'Multi-Wire',
    'ارت': 'Earthing',
    'هوائی': 'Overhead',
    'ترولی وایر': 'Trolley Wire',
    'مسنجر': 'Messenger',
    'دراپر': 'Dropper',
    'جوش': 'Welding',
    'نوع پوشش': 'Coating Type',
    'همه پوشش‌ها': 'All Coatings',
    'بدون پوشش': 'Bare / Uncoated',
    'قلع‌اندود': 'Tinned',
    'قلع اندود': 'Tinned',
    'بازه قطر (میلی‌متر)': 'Diameter Range (mm)',
    'همه سایزها': 'All Diameters',
    'ریز (کمتر از ۰.۵ mm)': 'Fine (< 0.5 mm)',
    'متوسط ریز (۰.۵ تا ۱.۵ mm)': 'Medium-Fine (0.5–1.5 mm)',
    'متوسط (۱.۵ تا ۴ mm)': 'Medium (1.5–4 mm)',
    'ضخیم و مفتول (۴ تا ۲۰ mm)': 'Heavy / Rod (4–20 mm)',
    'سطح مقطع اسمی (mm²)': 'Nominal Cross-Section (mm²)',
    'همه مقاطع': 'All Cross-Sections',
    'تا ۲.۵ mm²': 'Up to 2.5 mm²',
    '۴ تا ۱۶ mm²': '4 to 16 mm²',
    '۲۵ تا ۷۰ mm²': '25 to 70 mm²',
    '۹۵ تا ۳۰۰ mm²': '95 to 300 mm²',
    'ثبت‌نشده / مفتولی': 'Unspecified / Rod',
    'حالت / ساختار': 'Temper / Structure',
    'همه حالت‌ها': 'All Tempers',
    'نرم (آنیل‌شده)': 'Soft (Annealed)',
    'سخت': 'Hard',
    'آلیاژی (نقره / نیکل / قلع)': 'Alloyed (Ag / Ni / Sn)',
    'پاک کردن فیلترها': 'Reset Filters',
    'کد کالا': 'SKU Code',
    'عنوان کالا': 'Product Title',
    'گروه': 'Group',
    'قطر (mm)': 'Diameter (mm)',
    'رشته': 'Strands',
    'سطح مقطع (mm²)': 'Section (mm²)',
    'عملیات': 'Action',
    'استعلام': 'RFQ',
    'جستجو (کد کالا، عنوان، آلیاژ...)': 'Search (SKU, title, alloy...)',
    'مثال: 33001 یا نقره یا قلع یا 120': 'e.g. 33001, silver, tin, or 120',
    'مبنا: فایل رکوردهای محصولات مس': 'Source: Copper Products Catalog File',
    '۱,۴۷۶ کد کالا در فایل مرجع': '1,476 SKUs in Source Catalog',
    'سیم، هادی و مفتول مسی استاندارد': 'Standard Copper Wire, Conductor & Rod',
    'فیلترینگ دقیق بر اساس قطر (mm)، سطح مقطع (mm²)، پوشش و نوع ساختار': 'Filter precisely by diameter (mm), cross-section (mm²), coating, and temper',
    '۱,۴۷۶': '1,476',
    'تعداد کل رکوردها در فایل اکسل مرجع': 'Total SKU records in source Excel file',
    '۱۱ گروه': '11 Groups',
    'دسته‌بندی اصلی (مفتول، تک‌رشته، افشان، هوایی...)': 'Main groups (Rod, Single, Flex, Overhead...)',
    '۲ نوع': '2 Types',
    'پوشش ثبت‌شده (بدون پوشش و قلع‌اندود)': 'Recorded coatings (Bare & Tinned)',
    '۰.۲۵ تا ۳۰۰': '0.25 – 300',
    'بازه سطح مقطع اسمی (میلی‌متر مربع)': 'Nominal cross-section range (mm²)',
    'داده‌های قیمت و روند بازار': 'Market Prices & Trends',
    'اشتراک سامانه داده‌های بازار': 'Market Data Subscription',
    'برای نرخ‌های لحظه‌ای:': 'For live prices:',
    'محصولی با این ترکیب فیلتر پیدا نشد.': 'No products matched these filters.',
    'نمایش همه محصولات': 'Show All Products',
    'اطلاعیه قیمت‌گذاری و استعلام': 'Pricing & RFQ Notice',

    // Market Data Page
    'هوش بازار فلزات پایه': 'Base Metals Market Intelligence',
    'داده‌های به‌روز قیمت و': 'Live Price Data &',
    'روندهای بازار': 'Market Trends',
    'این سرویس از طریق یک پلتفرم تخصصی هوش بازار (Market Intelligence) و تحلیل داده در حوزه': 'This service is delivered through a specialized Market Intelligence and data analytics platform focused on the',
    'بازار فلزات پایه': 'base metals market',
    'و صنایع وابسته ارائه می‌شود و با اتصال آمار قیمت، تغییرات ارزی و اخبار اثرگذار، تصمیم‌سازی سازمانی را دقیق‌تر و مبتنی بر شواهد می‌کند.': 'and related industries—connecting price statistics, FX movements, and impactful news for sharper, evidence-based decisions.',
    'ورود و تهیه اشتراک داده‌های بازار': 'Subscribe for Market Data',
    'ورود به بازارگاه آرتابین': 'Enter Artabin Marketplace',
    'دسترسی نیازمند اشتراک': 'Subscription Required',
    'شرط دسترسی به داده‌های بازار': 'Market Data Access Requirement',
    'برای مشاهده قیمت‌های به‌روز و روندهای بازار باید اکانت تهیه کنید': 'An active account is required to access live prices and market trends',
    'داده‌های لحظه‌ای، نمودارهای روند، گزارش‌های تحلیلی و تغییرات نرخ ارز و بازار فلزات از طریق حساب کاربری فعال در': 'Real-time prices, trend charts, analytical reports, and FX/metals updates are available via an active account on the',
    'سامانه تخصصی داده‌های بازار': 'Dedicated Market Data Platform',
    'قابل استفاده است.': '.',
    'داده‌ها و گزارش‌های تخصصی بازار فلزات پایه': 'Specialized base metals market data & reports',
    'اتصال تغییرات قیمت، نرخ ارز و اخبار اثرگذار': 'Price movements linked with FX rates & key news',
    'دسترسی از طریق پنل وب، اپلیکیشن موبایل و API سازمانی': 'Access via Web Panel, Mobile App & Enterprise API',
    'مشاهده و خرید اشتراک داده‌های بازار ←': 'Buy Market Data Subscription →',
    'معرفی مرجع داده': 'Data Platform Overview',
    'امکانات سامانه هوش بازار فلزات پایه': 'Market Intelligence Capabilities',
    'این سامانه فراتر از اعلام ساده قیمت عمل کرده و داده‌های بازار فلزات پایه را برای تصمیم‌سازی آگاهانه و شفاف یکپارچه می‌کند.': 'Going beyond raw price quotes, this platform unifies base metals market data for informed, transparent decision-making.',
    '۰۱': '01',
    '۰۲': '02',
    '۰۳': '03',
    '۰۴': '04',
    'گزارش‌های بازار و قیمت': 'Market & Price Reports',
    'انتشار آمار، ارقام و گزارش‌های مرتبط با نوسانات قیمت فلزات پایه و صنعتی همراه با رصد تغییرات ارزی و اخبار اثرگذار.': 'Statistics and reports tracking base and industrial metal price movements alongside FX shifts and market news.',
    'هوش بازار (Market Intelligence)': 'Market Intelligence',
    'تحلیل روندها و پیوند دادن داده‌های قیمتی، ارز و رویدادهای بازار برای ارائه تصویر روشن‌تر و قابل اتکا به فعالان صنعت.': 'Connecting price trends, currency changes, and market events into a clear, actionable view for industry players.',
    'تصمیم‌سازی سازمانی مبتنی بر شواهد': 'Evidence-Based Decisions',
    'کمک به واحدهای خرید، فروش، بازرگانی و مالی سازمان‌ها برای درک بهتر تغییرهای بازار و اتخاذ تصمیم‌های دقیق‌تر.': 'Helping procurement, sales, trading, and finance teams read market shifts and act with greater precision.',
    'وب، اپلیکیشن موبایل و API': 'Web, Mobile App & API',
    'ارائه سرویس در قالب پنل تحت وب، اپلیکیشن موبایل و رابط برنامه‌نویسی (API) جهت یکپارچه‌سازی داده‌ها در سیستم‌های سازمانی.': 'Available as a web dashboard, mobile app, and API for seamless integration into enterprise systems.',
    'پیش‌نمایش قفل‌شده داده‌های بازار فلزات': 'Locked preview of metals market data',
    'داشبورد داده‌های به‌روز قیمت و روندها': 'Live Prices & Trends Dashboard',
    'برای استفاده از داده‌های به‌روز قیمت، نمودارهای روند و گزارش‌های تحلیلی بازار، تهیه اشتراک فعال الزامی است.': 'An active subscription is required to unlock live prices, trend charts, and analytical market reports.',
    'ورود به حساب بازارگاه': 'Sign In to Marketplace',
    '© ۱۴۰۵ آرتابین — بخش داده‌های بازار (': '© 2026 Artabin — Market Data (',
    'سامانه هوش بازار': 'Market Intelligence Platform',

    // Weekly Hub
    'از «حجره و نسیه» تا': 'From Traditional Trade to',
    'تجارت قابل اعتماد': 'Trusted Commerce',
    'پادکست و سلسله محتوای تخصصی بازار فلزات': 'Metals Market Podcast & Videocast Series',
    'عضویت رایگان در ویکلی': 'Subscribe Free to Weekly',
    'همه قالب‌ها (پادکست و ویدیوکست)': 'All Formats (Podcast & Videocast)',
    'فقط پادکست (صوتی)': 'Podcast Only (Audio)',
    'فقط ویدیوکست (تصویری)': 'Videocast Only (Video)',
    'همه فصل‌ها (۱۲)': 'All Seasons (12)',
    'فصل اول: کالبدشکافی معامله (۱–۴)': 'Season 1: Anatomy of a Deal (1–4)',
    'فصل دوم: تله‌های درون شرکت (۵–۸)': 'Season 2: Internal Traps (5–8)',
    'فصل سوم: سپر دفاعی دیجیتال (۹–۱۲)': 'Season 3: Digital Shield (9–12)',
    'فهرست ۱۲ قسمت آرتابین تاک': '12 Episodes of Artabin Talk',
    'سیر تطور «معامله» از گذشته تا بستر امن آینده': 'Evolution of the Transaction: Past to Secure Future',
    'چهار اصل پیش از شروع هر گفتگو': 'Four-Step Storytelling Framework',
    'پادکست + ویدیوکست': 'Podcast + Videocast',
    'پادکست': 'Podcast',
    'ویدیوکست': 'Videocast',
    'مشاهده سناریوی اختصاصی پادکست / ویدیوکست ←': 'Open Episode Scenario →',

    // Login Page
    'ورود / ثبت‌نام در بازارگاه': 'Sign In / Register',
    'ابتدا نوع کاربری و نقش خود در زنجیره فلزات را انتخاب کنید.': 'Select your entity type and primary role in the metals value chain.',
    'شخصیت حقوقی': 'Corporate / Legal',
    'شخصیت حقیقی': 'Individual',
    'نقش اصلی شما در بازارگاه': 'Your Primary Role',
    'خریدار': 'Buyer',
    'فروشنده': 'Seller',
    'تامین‌کننده مالی': 'Financier',
    'شماره همراه یا ایمیل سازمانی': 'Mobile Number or Work Email',
    'نام شرکت / سازمان (اختیاری در این اتود)': 'Company / Organization Name (optional)',
    'دریافت کد یک‌بارمصرف و ورود': 'Request OTP & Continue',
    'دسترسی به داده‌های به‌روز قیمت و روندهای بازار': 'Access to Live Prices & Market Trends',
    'ورود و خرید اشتراک داده‌های بازار ←': 'Get Market Data Subscription →',
    'آشنایی با داده‌های بازار': 'About Market Data',

    // FAQ & Privacy
    'سوالات': 'Frequently Asked',
    'متداول': 'Questions',
    'همه سوالات': 'All Questions',
    'عمومی و ثبت‌نام': 'General & Onboarding',
    'بازرسی، لجستیک و انبار': 'Inspection, Logistics & Storage',
    'امنیت و قوانین ایران': 'Security & Compliance',
    'نمایش همه سوالات': 'Show All Questions',
    'پاسخ سوال خود را پیدا نکردید؟': "Didn't find your answer?",
    'ارتباط با پشتیبانی': 'Contact Support',
    'حریم خصوصی در': 'Privacy Policy at',
    'بازارگاه آرتابین': 'Artabin Marketplace',
    'مشاهده سوالات متداول': 'View FAQ',
    'مجله': 'Magazine',
    'شماره‌های مجله آرتابین': 'Artabin Magazine Issues',
    'مطالعه نسخه وب ←': 'Read Web Edition →',
    'مطالعه پرونده ویژه شماره ۰۷': 'Read Issue 07 Feature',

    // Dynamic Articles & Episodes titles (data.js)
    'از شکایت‌نامه‌ی گِلیِ مس تا بستر امن معامله (۹ فصل با تصاویر موزه‌ای)': 'From Clay Copper Complaints to Secure Trading (9 Museum Chapters)',
    'بهای تمام‌شده واقعی معامله مس؛ چرا مقایسه صرفِ قیمت روی فاکتور کافی نیست؟': 'True Landed Cost in Copper Deals: Why Invoice Price Isn’t Enough',
    'مدیریت سرمایه در گردش و ریسک چک در معاملات اعتباری فلزات': 'Working Capital & Check Risk in Credit-Based Metals Trading',
    'استانداردسازی مشخصات سیم، هادی و مفتول مسی پیش از بازرسی و بارگیری': 'Standardizing Copper Wire, Conductor & Rod Specs Before Inspection',
    'مدیریت موجودی انبار و آرشیو متمرکز اسناد بارگیری و تحویل': 'Warehouse Stock Control & Centralized Dispatch Documentation',
    'از ثبت RFQ تا بستن قرارداد در اتاق معامله؛ کاهش فاصله توافق تا تسویه': 'From RFQ to Contract: Shrinking the Gap Between Agreement & Settlement',
    'چرا در بازار فلزات ایران، معامله فقط «قیمت» نیست؟': 'Why a Metals Deal in Iran Is Never Just About Price',
    'اعتباری فروختن و اعتباری خریدن؛ قمار روی چه چیزی؟': 'Buying & Selling on Credit: What Are You Really Betting On?',
    'وقتی ارز و تورم می‌جهد، قولِ تلفنی چقدر ارزش دارد؟': 'When FX & Inflation Spike, What Is a Verbal Promise Worth?',
    'مالیات، شفافیت و تحریم؛ چرا زیرزمینی ماندن هم دیگر امن نیست؟': 'Tax, Transparency & Sanctions: Why Staying Off-Record Isn’t Safe',
    'معامله در واتس‌اپ و سررسید؛ حافظه پولی شرکت دست کیست؟': 'Deals in WhatsApp & Notebooks: Who Owns Your Company’s Memory?',
    'مشتری خوب و مشتری دردسرساز؛ چرا با همه یک‌جور معامله می‌کنیم؟': 'Good Buyers vs. Problem Buyers: Why Treat Everyone the Same?',
    'از استعلام قیمت تا تحویل بار؛ کجا پول گم می‌شود؟': 'From Price Inquiry to Delivery: Where Does Money Leak?',
    'وقتی برندینگ معنا ندارد؛ چرا در بازار سنتی «نام» هنوز کار می‌کند؟': 'When Classic Branding Fails: Why Reputation Still Wins',
    'فناوری در انتهای اولویت‌ها؛ کی دیجیتالی شدن پول درمی‌آورد؟': 'Tech Last on the List: When Does Digital Actually Pay Off?',
    'زبان مشترک در معامله؛ کدینگ و استاندارد چطور دعوا را کم می‌کند؟': 'A Shared Language: How SKU Coding Cuts Delivery Disputes',
    'از دیجیتالی شدن تا هوش مصنوعی و بلاکچین در معاملات فلزات': 'From Digitization to AI & Blockchain in Metals Trading',
    'بستر امن معامله و ابزارهای مالی نوین؛ نقشه راه ۵ سال آینده': 'Secure Trading Platforms & Modern Finance: A 5-Year Roadmap',

    // --- Contact & Footers ---
    '© ۱۴۰۵ آرتابین': '© 2026 Artabin',
    // Audit fixes: login.html
    'پلتفرم معاملاتی B2B و B2C فلزات': 'B2B & B2C Metals Trading Platform',
    'ورود به اتاق معامله و': 'Enter the Trading Room &',
    'پروفایل ۳۶۰': '360° Profile',
    'اختصاصی': 'Dedicated',
    'با ورود به بازارگاه آرتابین، به میز خرید و فروش، خدمات تامین مالی، بازرسی مستقل، هماهنگی لجستیک و انبار، و پوشه متمرکز معاملات دسترسی دارید.': 'Sign in to access the buying & selling desks, financing tools, independent inspection, logistics & warehousing, and centralized deal cartable.',
    '۶': '6',
    'نقش اکوسیستم': 'Ecosystem Roles',
    '۹': '9',
    'خدمت یکپارچه': 'Integrated Services',
    '۲۴/۷': '24/7',
    'پشتیبانی تخصصی': 'Dedicated Support',
    'برای استفاده از داده‌های لحظه‌ای قیمت و روندهای بازار فلزات، تهیه اشتراک (خرید اکانت) الزامی است. این سرویس از طریق': 'Access to live metals pricing and market trends requires an active subscription via the',
    'سامانه تخصصی هوش بازار': 'Dedicated Market Intelligence Platform',
    'ارائه می‌شود.': '.',
    'با ورود به آرتابین،': 'By signing in to Artabin, you agree to our',
    'سیاست حریم خصوصی': 'Privacy Policy',
    'و قوانین امنیتی بازارگاه را می‌پذیرید.': 'and marketplace security terms.',
    'مثال: 0912xxxxxxx یا name@company.ir': 'e.g. 0912xxxxxxx or name@company.com',
    'مثال: صنایع مس و فولاد ...': 'e.g. Artabin Copper Industries...',
    // Audit fixes: article.html
    'در حال بارگذاری مقاله...': 'Loading article...',
    'آ': 'A',
    'تیم پژوهش بازار آرتابین': 'Artabin Market Research Team',
    'تحلیلگر ارشد': 'Senior Analyst',
    'فهرست مطالب': 'Table of Contents',
    'ابزارهای مطالعه': 'Reading Tools',
    'کپی لینک مقاله': 'Copy Article Link',
    'ذخیره در نشان‌شده‌ها': 'Bookmark Article',
    'نکات کلیدی گزارش': 'Key Takeaways',
    'روند قیمت مرجع': 'Benchmark Price Trend',
    '۱ ماه': '1M',
    '۳ ماه': '3M',
    '۶ ماه': '6M',
    '۱ سال': '1Y',
    'آماده معامله شفاف در آرتابین هستید؟': 'Ready for Transparent Trading on Artabin?',
    'به اتاق معامله، پروفایل ۳۶۰ اختصاصی و خدمات تامین مالی و بازرسی دسترسی پیدا کنید.': 'Access the trading room, dedicated 360° profile, financing, and independent inspection services.',
    'پیشنهاد تحریریه': 'Editor’s Pick',
    'مقالات مرتبط': 'Related Articles',
    'بازگشت به آرشیو وبلاگ ←': '← Back to Blog Archive',
    // Audit fixes: episode.html
    'قسمت ۰۱': 'Episode 01',
    'فصل اول': 'Season 1',
    'نسخه صوتی (پادکست) · آماده انتشار پس از ضبط': 'Audio Podcast · Ready for release after recording',
    '۳۶:۰۰': '36:00',
    'بخش‌های سناریوی این قسمت': 'Episode Script Sections',
    'قلاب شروع': 'Opening Hook',
    'زاویه تاریخی': 'Historical Angle',
    'ساختار و زمان‌بندی ضبط': 'Recording Outline & Timing',
    'پرسش‌های کلیدی مصاحبه': 'Key Interview Questions',
    'معیار عملی پایان برنامه': 'Practical Takeaway',
    'رفتن به سایر قسمت‌ها': 'Browse Other Episodes',
    'قسمت قبلی': 'Previous Episode',
    'قسمت بعدی': 'Next Episode',
    'همه ۱۲ قسمت': 'All 12 Episodes',
    'قلاب شروع (Hook)': 'Opening Hook',
    'زاویه تاریخی و سیر تطور این قسمت': 'Historical Angle & Evolution',
    'پرسش‌های کلیدی مصاحبه با مهمانان': 'Key Guest Interview Questions',
    'بازگشت به آرتابین تاک': 'Back to Artabin Talk',
    'آرشیو آرتابین تاک': 'Artabin Talk Archive',
    // Audit fixes: products.html, magazine.html, market-data.html, index.html
    'کاتالوگ محصولات مس': 'Copper Products Catalog',
    'در حال بارگذاری...': 'Loading...',
    'نمایش همه رکوردهای مطابق': 'Show All Matching Records',
    'پرونده ویژه: از پروفایل ۳۶۰ اختصاصی تا انبارداری هوشمند': 'Feature Report: From Dedicated 360° Profile to Smart Warehousing',
    'ورود و خرید اشتراک داده‌های بازار': 'Sign In & Subscribe to Market Data',
    'بستن مقاله': 'Close Article',
    'ارزش پیشنهادی تفکیک‌شده': 'Tailored Value Proposition',
    'خدمات و ویژگی‌های اختصاصی خریداران و فروشندگان': 'Dedicated Features for Buyers & Sellers',
    'امکانات بازارگاه آرتابین دقیقاً متناسب با نیاز عملیاتی و دغدغه تجاری هر سمت معامله طراحی شده است.': 'Artabin tools are purpose-built around the operational needs and commercial priorities of both sides of every trade.',
    'برای خریداران': 'For Buyers',
    'میز خرید': 'Buying Desk',
    'خرید مطمئن، مقایسه شفاف پیشنهادها و مدیریت کامل تامین مواد اولیه در یک بستر استاندارد.': 'Secure procurement, transparent quote comparisons, and end-to-end raw material sourcing on one standardized platform.',
    'ثبت سریع استعلام خرید (RFQ)': 'Fast Structured RFQs',
    'انتخاب دقیق کد کالا، سایز، پوشش، تناژ و زمان تحویل از کاتالوگ استاندارد.': 'Specify exact SKU, dimensions, coating, tonnage, and delivery schedule from a standardized catalog.',
    'دسترسی به تامین‌کنندگان احرازهویت‌شده': 'Access Verified Suppliers',
    'بررسی سابقه، مجوزها و پروفایل ۳۶۰ فروشندگان پیش از شروع مذاکره.': 'Review track records, licenses, and 360° seller profiles before entering negotiations.',
    'مقایسه ساختاریافته پیشنهادها': 'Side-by-Side Quote Comparison',
    'بررسی هم‌زمان قیمت، شرایط تسویه، بازرسی و زمان تحویل در یک جدول واحد.': 'Evaluate pricing, payment terms, inspection coverage, and lead times in one unified view.',
    'بازرسی فنی و تامین مالی زنجیره‌ای': 'Inspection & Supply-Chain Financing',
    'تایید کیفیت پیش از حمل و استفاده از ابزارهای اعتباری برای مدیریت نقدینگی.': 'Verify quality prior to dispatch and leverage credit instruments to optimize working capital.',
    'کارتابل متمرکز اسناد و رهگیری تحویل': 'Centralized Cartable & Delivery Tracking',
    'نگهداری پیش‌فاکتور، گواهی بازرسی، رسید انبار و بارنامه در یک پوشه قابل پیگیری.': 'Keep proformas, inspection certificates, warehouse receipts, and bills of lading in one traceable folder.',
    'شروع به‌عنوان خریدار ←': 'Start as a Buyer →',
    'برای فروشندگان': 'For Sellers',
    'میز فروش': 'Selling Desk',
    'دسترسی مستقیم به تقاضای واقعی صنعت، مدیریت حرفه‌ای مذاکرات و کاهش ریسک وصول و تسویه.': 'Direct access to real industrial demand, structured negotiation workflows, and lower settlement risk.',
    'دریافت مستقیم تقاضای احرازهویت‌شده': 'Direct Verified Demand',
    'مشاهده استعلام‌های واقعی و هدفمند خریداران معتبر صنعتی بدون اتلاف زمان.': 'Receive qualified, verified RFQs from real industrial buyers without wasted outreach.',
    'مدیریت موجودی و عرضه در میز فروش': 'Inventory & Offer Management',
    'معرفی ساختاریافته محصولات، استانداردها، پوشش‌ها و ظرفیت تحویل قابل ارائه.': 'Showcase structured specifications, standards, coatings, and available delivery capacity.',
    'مکاتبه و مذاکره امن و اختصاصی': 'Private, Secure Negotiations',
    'تبادل محرمانه شرایط تجاری، قیمت و ثبت کامل تاریخچه توافق‌ها با هر مشتری.': 'Exchange confidential terms and pricing with a complete audit log for every counterparty.',
    'پشتیبانی مالی، انبار و لجستیک': 'Financing, Warehousing & Logistics',
    'کاهش ریسک اعتباری معامله و هماهنگی حمل و رسید انبار با شرکای تاییدشده.': 'Mitigate credit risk and coordinate dispatch and warehouse receipts with verified partners.',
    'ساخت سابقه معتبر تجاری': 'Build a Verifiable Track Record',
    'تبدیل هر معامله موفق به اعتبار قابل استناد در پروفایل ۳۶۰ اختصاصی سازمان.': 'Turn every completed deal into trusted commercial credibility on your 360° profile.',
    'شروع به‌عنوان فروشنده ←': 'Start as a Seller →',
    '© ۱۴۰۵ آرتابین — وبلاگ تخصصی بازارگاه آنلاین فلزات': '© 2026 Artabin — Metals Marketplace Blog',
    '© ۱۴۰۵ آرتابین — صفحه داخلی مقاله (نسخه ۲.۰)': '© 2026 Artabin — Article Reader',
    '© ۱۴۰۵ آرتابین — تماس با ما': '© 2026 Artabin — Contact Us',
    '© ۱۴۰۵ آرتابین — سناریوی اختصاصی پادکست و ویدیوکست آرتابین تاک': '© 2026 Artabin — Artabin Talk Episode Script',
    '© ۱۴۰۵ آرتابین — روایت مستند تاریخچه تکامل معامله (تصاویر: موزه‌ی بریتانیا، یونسکو و Wikimedia Commons)': '© 2026 Artabin — Documented History of Trade Evolution (Photos: British Museum, UNESCO & Wikimedia Commons)',
    '© ۱۴۰۵ آرتابین — کاتالوگ محصولات پایه مس': '© 2026 Artabin — Copper Products Catalog',
    '© ۱۴۰۵ آرتابین — درباره ما': '© 2026 Artabin — About Us',
    '© ۱۴۰۵ آرتابین — آرتابین تاک': '© 2026 Artabin — Artabin Talk',
    '© ۱۴۰۵ آرتابین — مجله آرتابین': '© 2026 Artabin — Artabin Magazine',
    '© ۱۴۰۵ آرتابین — سوالات متداول (FAQ)': '© 2026 Artabin — Frequently Asked Questions',
    '© ۱۴۰۵ آرتابین — سیاست حریم خصوصی و صیانت از داده‌ها': '© 2026 Artabin — Privacy Policy & Data Protection',

    // --- Weekly Page (weekly.html) ---
    'در': 'In',
    'حرف از شعار و نسخه‌پیچی فناوری نیست. نقطه شروع ما': 'we skip tech hype and jargon. Our starting point is',
    'کالبدشکافی یک معامله واقعی خرید و فروش': 'dissecting a real buy/sell transaction',
    'است؛ جایی که پول، زمان و اعتماد پشت تلفن، واتس‌اپ و چک سه‌ماهه درگیر ریسک می‌شود.': '— where money, time, and trust face real risk over phone calls, WhatsApp, and 90-day checks.',
    'ایمیل سازمانی یا شخصی خود را وارد کنید': 'Enter your work or personal email',
    'ساختار سلسله محتوا': 'Series Structure',
    '۳ فصل': '3 Seasons',
    'مسیر تدریجی': 'Step-by-step arc',
    'تعداد قسمت‌های طراحی‌شده': 'Planned Episodes',
    '۱۲ قسمت': '12 Episodes',
    'پادکست و ویدیوکست': 'Podcast & Videocast',
    'نقطه شروع گفتگو': 'Starting Point',
    'معامله واقعی': 'Real Deal',
    'بدون واژه فناورانه': 'Zero tech jargon',
    'خروجی هر قسمت': 'Every Episode Ends With',
    'معیار عملی': 'Actionable Rule',
    'برای مدیر خرید و فروش': 'For buyers & sellers',
    'مواضع ثابت آرتابین تاک': 'Artabin Talk Editorial Method',
    'گام ۰۱ · تاریخ': 'Step 01 · History',
    'پیش‌زمینه تاریخی': 'Historical Background',
    'هر موضوع از ریشه تاریخی‌اش باز می‌شود: کاروانسرا، حجره، برات و مقیاس‌های کهن تجارت فلز.': 'Every topic opens with its historical roots: caravanserais, bazaars, bills of exchange, and ancient weights.',
    'گام ۰۲ · تطور': 'Step 02 · Evolution',
    'سیر تحول در زمان': 'Evolution Over Time',
    'مرور مسیر تغییر از دفترچه و تلفن و فکس تا اکسل، واتس‌اپ و بازارگاه‌های مدیریت‌شده.': 'Tracing change from ledgers, phone, and fax to Excel, WhatsApp, and managed marketplaces.',
    'گام ۰۳ · تخصص': 'Step 03 · Practice',
    'کالبدشکافی امروز': 'Modern Breakdown',
    'ورود به جزئیات فنی، مالی، اعتباری، کدینگ، بازرسی و مقررات واقعی امروز بازار ایران.': 'Deep dive into technical, financial, credit, SKU coding, inspection, and compliance realities today.',
    'گام ۰۴ · عمل': 'Step 04 · Action',
    'معیار و تصمیم عملی': 'Practical Takeaway',
    'جمع‌بندی بدون شعار با یک اقدام مشخص برای مدیر خرید، فروش یا مالی جهت کاهش ریسک.': 'A no-hype closing action for buying, sales, or finance leads to cut deal risk immediately.',
    'خط زمانی محوری محتوای آرتابین': 'Core Historical Narrative Spine',
    'هسته اصلی تمام بحث‌های ما یک چیز است:': 'At the heart of every discussion is one thing:',
    'معامله میان خریدار و فروشنده': 'the transaction between buyer and seller',
    '. در این مسیر بررسی می‌کنیم این رابطه انسانی در گذر تاریخ چه تغییراتی کرده و امروز با فناوری و ابزارهای مالی به کجا رسیده است.': '. We trace how this human relationship evolved across history and where modern tools and finance take it today.',
    'مطالعه روایت کامل ۹ فصل با تصاویر موزه‌ای و منابع معتبر ←': 'Read the 9-chapter museum-documented history →',
    '۰۵': '05', '۰۶': '06', '۰۷': '07', '۰۸': '08', '۰۹': '09',
    'مبادله پایاپای و پیمانه': 'Barter & Early Measures',
    'دادوستد مستقیم فلز و مس بر پایه نیاز و وزن اولیه در جوامع کهن.': 'Direct exchange of metals and copper by weight and immediate need in ancient societies.',
    'سکه، عیار و کاروانسرا': 'Coins, Purity & Caravanserais',
    'مُهر و نشان تاجر برای تضمین خلوص، وزن و امنیت مسیر تجارت.': 'Merchant seals guaranteeing purity, weight, and caravan security along trade routes.',
    'حجره، سیاق و برات': 'Bazaar Ledgers & Credit Notes',
    'پیدایش حواله، اعتبار و شبکه اعتماد در بازار بدون حمل پول نقد.': 'The birth of drafts, trade credit, and trust networks without carrying physical cash.',
    'تلگراف، تلفن و فکس': 'Telegraph, Phone & Fax',
    'سرعت بیشتر در توافق، اما ایجاد شکاف زمانی میان قول و تسویه.': 'Faster agreements, creating a risky time gap between verbal promise and settlement.',
    'اکسل و پیام‌رسان‌ها': 'Excel & Messaging Apps',
    'افزایش حجم استعلام همراه با پراکندگی اسناد و نبود حافظه واحد.': 'More inquiries at the cost of scattered records and lost institutional memory.',
    'دیجیتالی شدن و بازارگاه': 'Digitization & Marketplaces',
    'کدینگ واحد، احراز هویت، بازرسی، لجستیک و کارتابل متمرکز معاملات.': 'Unified SKU coding, KYB, inspection, logistics, and centralized deal folders.',
    'هوش مصنوعی (AI)': 'Artificial Intelligence (AI)',
    'تحلیل روند و قیمت، پیش‌بینی تقاضا و اعتبارسنجی هوشمند طرفین.': 'Price & trend analysis, demand forecasting, and smarter counterparty risk scoring.',
    'بلاکچین و توکن‌سازی': 'Blockchain & Tokenization',
    'ردیابی اصالت کالا، قرارداد هوشمند و اسناد غیرقابل تغییر (RWA).': 'Provenance tracking, smart contracts, and immutable real-world asset records (RWA).',
    'ابزار مالی و بستر امن': 'Modern Finance & Safe Platform',
    'تامین مالی زنجیره‌ای، مدیریت خزانه و معامله امن برای خریدار و فروشنده.': 'Supply chain finance, treasury management, and safer deals for buyers and sellers.',
    'سناریوی خط‌به‌خط برنامه‌ها': 'Episode-by-Episode Scenarios',
    'مشاهده همه مقالات وبلاگ ←': 'View All Blog Articles →',
    'فصل اول · کالبدشکافی معامله': 'Season 1 · Anatomy of a Deal',
    'فصل دوم · تله‌های درون شرکت': 'Season 2 · Internal Traps',
    'فصل سوم · سپر دفاعی دیجیتال': 'Season 3 · Digital Shield',
    '⏳ زاویه تاریخی:': '⏳ Historical Angle:',
    // Episode historical angles & durations
    'از عیار و پیمانه کاروانسرا و لوح شکایت اِیا-ناصر تا پیش‌فاکتورهای امروز': 'From caravanserai weights & the Ea-nasir tablet to modern invoices',
    'از «برات و حواله تجار» در تاریخ ایران تا چک سه‌ماهه و تامین مالی زنجیره‌ای': 'From historic Persian credit drafts to 90-day checks & supply chain finance',
    'از چاپار و تلگراف مورس تا تلفن و فاصله ۲۴ تا ۷۲ ساعته امروز': 'From couriers & Morse telegraph to phone calls & the 24–72h gap',
    'از دیوان و دفاتر ثبت کهن تا مقررات شفافیت و تجارت الکترونیک امروز': 'From ancient trade registries to modern e-commerce transparency rules',
    'تحول ثبت دانش از لوح گلی و دفتر سیاق تا سررسید، چت و آرشیو متمرکز': 'From clay tablets & Siyaq ledgers to notebooks, chats & central archives',
    'از دفتر حساب حجره‌ای تا رتبه‌بندی عددی خوش‌حسابی امروز': 'From bazaar account books to numeric payment-reliability scoring',
    'از چرخه کاروان و بارانداز تا مسیر RFQ، انبار، بازرسی و تسویه امروز': 'From caravan yards to modern RFQ, warehousing, inspection & settlement',
    'از مُهر و نشان تاجر معتبر تا انتقال اعتبار «شخص» به «سیستم»': 'From merchant seals to shifting trust from individuals to systems',
    'از ترازوی دیجیتال و تلکس تا نرم‌افزارهای ناکام و مدل هیبریدی امروز': 'From digital scales & telex to failed software & practical hybrid tools',
    'از اوزان محلی قدیمی تا کدینگ دقیق سیم، هادی و مفتول مسی': 'From local weights to precise copper wire, conductor & rod SKU coding',
    'از بازارگاه تلفنی اروپا و آسیا تا بازارگاه مدیریت‌شده، AI و RWA': 'From phone trading in Europe & Asia to managed marketplaces, AI & RWA',
    'جمع‌بندی ۹ دوره تکامل معامله: از پیمانه کهن تا بستر امن آینده': '9 eras of trade evolution: from ancient measures to secure platforms',
    '۳۶ دقیقه': '36 min',
    '۳۲ دقیقه': '32 min',
    '۲۸ دقیقه': '28 min',
    '۳۸ دقیقه': '38 min',
    '۲۴ دقیقه': '24 min',
    '۲۲ دقیقه': '22 min',
    '۲۷ دقیقه': '27 min',
    '۲۵ دقیقه': '25 min',
    '۲۶ دقیقه': '26 min',
    '۳۰ دقیقه': '30 min',
    '۳۵ دقیقه': '35 min',
    '۳۴ دقیقه': '34 min',
    '۰۱': '01', '۰۲': '02', '۰۳': '03', '۰۴': '04',
    '۰۵': '05', '۰۶': '06', '۰۷': '07', '۰۸': '08', '۰۹': '09', '۱۰': '10', '۱۱': '11', '۱۲': '12',

    // Weekly Episode Summaries
    'کالبدشکافی یک معامله واقعی که با کیلویی دو هزار تومان ارزان‌تر شروع شد، اما با تاخیر تحویل و مغایرت آنالیز سود کل فصل را بلعید.': 'Dissecting a real deal that started slightly cheaper per kg, only to erase the entire quarter’s margin through delays and spec mismatches.',
    'فروشندگان دقیقاً بر چه اساسی تصمیم می‌گیرند چک سه‌ماهه قبول کنند و ۳۰ روز تاخیر در تورم چه بلایی سر سود می‌آورد؟': 'How sellers decide to accept 90-day checks—and how a 30-day payment delay erodes profit under inflation.',
    'چند معامله در بازار فلزات تنها به دلیل فاصله زمانی میان توافق تلفنی تا واریز وجه به هم می‌خورد یا به کدورت می‌کشد؟': 'How many metals deals collapse simply because of the gap between a phone agreement and final wire transfer?',
    'مواجهه بی‌تعارف با ترس از رسمی شدن معاملات: مقایسه هزینه شفافیت هوشمند با هزینه بی‌سند بودن و از دست دادن اعتبار.': 'An honest comparison between the cost of smart transparency and the rising risk of undocumented deals.',
    'اگر فردا صبح کارشناس خرید یا مدیر فروش باسابقه گوشی‌اش را خاموش کند، چقدر از اطلاعات قیمت و تخفیف‌ها خارج می‌شود؟': 'If your senior buyer or sales lead leaves tomorrow, how much pricing history and customer knowledge walks out the door?',
    'تقسیم‌بندی واقعی مشتریان بر اساس حجم خرید، خوش‌حسابی و هزینه پیگیری — نه شعارهای کتابی بازاریابی.': 'Segmenting buyers practically by volume, payment reliability, and follow-up cost.',
    'ترسیم تصویری مسیر واقعی یک سفارش و کشف گلوگاه‌هایی که وقت مدیران را صرف آتش‌نشانی روزمره می‌کنند.': 'Mapping a real order step by step to expose bottlenecks that trap managers in daily firefighting.',
    'برند در صنعت فلزات یعنی خوش‌قولی، ثبات کیفیت، صحت وزن/آنالیز و تسویه بی‌دردسر — نه بیلبورد و شعار.': 'In metals B2B, brand means reliability, consistent specs, accurate weight, and clean settlement—not slogans.',
    'حق با بازاری‌هایی است که از نرم‌افزار گران و بی‌فایده فراری‌اند؛ مرز میان ژست مدرن بودن و ابزار کاهش ریسک.': 'Why traders rightly avoid bloated software—and what makes a practical risk-reduction tool worthwhile.',
    'چند درصد اختلافات پس از تحویل بار فقط به دلیل سوءتفاهم سر قطر، تعداد رشته، سطح مقطع یا پوشش است؟': 'How many delivery disputes stem purely from unclear diameter, strand count, cross-section, or coating?',
    'تفاوت سایت آگهی با بازارگاه مدیریت‌شده، نقش هوش مصنوعی در تحلیل ریسک و بلاکچین در سندسازی غیرقابل تغییر.': 'Managed marketplaces vs. classified boards, AI for risk analytics, and blockchain for immutable records.',
    'سه اقدام عملی و بدون رویاپردازی که یک خریدار یا فروشنده فلز باید از همین ماه انجام دهد تا از بازار عقب نماند.': 'Three grounded steps any metals buyer or seller can take this month without empty hype.',

    // --- Magazine Page (magazine.html) ---
    'شماره ویژه زمستان ۱۴۰۵': 'Special Issue · Winter 2026',
    'نشریه تحلیلی ماهانه با پرونده‌های عمیق، گفت‌وگو با مدیران صنعت، بررسی استانداردهای بازرسی کیفیت، تامین مالی زنجیره‌ای و نوآوری در لجستیک و انبارداری فلزات.': 'A monthly analytical publication featuring deep dives, executive interviews, quality inspection standards, supply chain finance, and metals logistics innovation.',
    'روی جلد شماره ۰۷ مجله آرتابین': 'Artabin Magazine Issue 07 Cover',
    'آرشیو دیجیتال نشریه': 'Digital Magazine Archive',
    'گذار از تجارت حجره‌ای به بازارگاه مدیریت‌شده': 'From Traditional Trade to Managed Marketplaces',
    'پرونده ویژه: حفظ اعتماد انسانی در کنار کاهش ریسک معامله': 'Feature: Preserving human trust while reducing deal risk',
    'اعتبار، چک و نقدینگی در شرایط تورمی': 'Credit, Checks & Liquidity Under Inflation',
    'بررسی هزینه واقعی خواب پول و ابزارهای تامین مالی زنجیره‌ای': 'True cost of capital tie-up and supply chain financing tools',
    'کدینگ و استانداردسازی کالا؛ پایان اختلافات تحویل': 'SKU Coding & Standardization: Ending Delivery Disputes',
    'از مشخصات فنی شفاف در استعلام تا بازرسی مستقل و رسید انبار': 'From clear specs in RFQs to independent inspection and receipts',
    'اسناد متمرکز، لجستیک و انبارهای متصل به اتاق معامله': 'Centralized Docs, Logistics & Connected Warehouses',
    'کاهش هزینه دموراژ و خطای تطبیق مالی در معاملات عمده': 'Reducing demurrage costs and reconciliation errors in bulk deals',
    '۶۸ صفحه': '68 pages',
    '۶۰ صفحه': '60 pages',
    '۵۴ صفحه': '54 pages',
    '۵۸ صفحه': '58 pages',

    // --- FAQ Page (faq.html) ---
    'راهنمای سریع بازارگاه و اکوسیستم': 'Quick Guide to the Marketplace & Ecosystem',
    'بر اساس الگوی راهنمای': 'Benchmarked against',
    'و متناسب با سازوکار بازار فلزات، قوانین ایران و خدمات یکپارچه آرتابین.': 'and tailored to the metals market, local regulations, and Artabin services.',
    'سوال خود را جستجو کنید (مثلاً: داده‌های بازار، تامین مالی، بازرسی، ثبت‌نام حقوقی...)': 'Search questions (e.g. market data, financing, inspection, onboarding...)',
    'جستجو در سوالات متداول': 'Search FAQ',
    'سوالی با این عبارت یا دسته‌بندی یافت نشد.': 'No questions matched your search or category.',
    'تیم پشتیبانی تخصصی آرتابین آماده راهنمایی خریداران، فروشندگان و شرکای عملیاتی است.': 'Our specialist support team is ready to assist buyers, sellers, and operational partners.',
    'بازارگاه آنلاین فلزات آرتابین چیست و چه بازیگرانی می‌توانند عضو شوند؟': 'What is Artabin and who can join?',
    'آرتابین یک بستر تخصصی برای تجارت شفاف فلزات است که ۶ بازیگر اصلی حقیقی و حقوقی شامل فروشندگان، خریداران، تامین‌کنندگان مالی، شرکت‌های بازرسی و کیفیت، لجستیک و انبارها را در یک اکوسیستم واحد به هم متصل می‌کند.': 'Artabin connects 6 core stakeholder groups—sellers, buyers, financiers, inspection & quality firms, logistics carriers, and warehouses—inside one transparent metals marketplace.',
    'برای ثبت‌نام و تایید پروفایل ۳۶۰ حقوقی در ایران چه مدارکی لازم است؟': 'What documents are needed for corporate 360° onboarding?',
    'برای اشخاص حقوقی معمولاً شناسه ملی، کد اقتصادی، آگهی ثبت و آخرین تغییرات روزنامه رسمی، مدارک هویتی صاحبان امضای مجاز و اطلاعات حساب بانکی شرکت جهت احراز هویت و تسویه مورد نیاز است.': 'Corporate entities typically submit national ID, economic code, official registration/gazette notices, authorized signatory IDs, and verified bank account details.',
    'پروفایل ۳۶۰ اختصاصی چه مزیتی برای کاربران دارد؟': 'What is the benefit of a dedicated 360° profile?',
    'پروفایل ۳۶۰ تصویری جامع و قابل اتکا از هویت تاییدشده، سوابق معاملاتی، گواهی‌های کیفیت و ظرفیت عملیاتی هر ذینفع ارائه می‌دهد و روند اعتمادسازی، مذاکره و استفاده از تامین مالی را سرعت می‌بخشد.': 'It presents verified identity, trade track record, quality certificates, and operational capacity in one trusted view—accelerating negotiation and credit access.',
    'تفاوت میز خرید و فروش در اتاق معامله با مکاتبه و مذاکره اختصاصی چیست؟': 'How do the Buy/Sell Desk and Private Negotiation differ?',
    'در میز خرید و فروش می‌توانید درخواست‌های خرید یا عرضه‌های تاییدشده را به‌صورت ساختاریافته ثبت و مقایسه کنید. پس از انتخاب پیشنهاد مناسب، مکاتبه و مذاکره اختصاصی در کانال امن برای نهایی کردن شرایط تحویل، بازرسی و پرداخت انجام می‌شود.': 'The Buy/Sell Desk lets you post and compare structured RFQs and offers. Private Negotiation provides a secure channel to finalize delivery, inspection, and payment terms.',
    'آیا اطلاعات قیمت‌های پیشنهادی و مذاکرات ما برای رقبا قابل مشاهده است؟': 'Are our quotes and negotiations visible to competitors?',
    'خیر. مذاکرات اختصاصی، قیمت‌های پیشنهادی و اسناد قراردادی صرفاً برای طرفین مجاز همان پرونده و با کنترل دسترسی مبتنی بر نقش قابل مشاهده است.': 'No. Quotes, negotiations, and contract records are strictly restricted to authorized parties in that deal via role-based access control.',
    'چگونه به داده‌های به‌روز قیمت و روندهای بازار فلزات دسترسی پیدا کنم؟': 'How do I access live metal prices and market trends?',
    'آیا سامانه داده‌های بازار علاوه بر قیمت لحظه‌ای، گزارش و API هم ارائه می‌دهد؟': 'Does the market data platform also offer reports and an API?',
    'بله. این سامانه در حوزه هوش بازار فلزات پایه، گزارش‌های قیمت، تغییرات ارزی، اخبار اثرگذار و تحلیل‌های روند را در قالب پنل وب، اپلیکیشن موبایل و رابط برنامه‌نویسی (API) در اختیار کاربران دارای اشتراک می‌گذارد.': 'Yes. Subscribers receive base metals reports, FX movements, impactful news, and trend analytics via web dashboard, mobile app, and API.',
    'خدمات تامین مالی در آرتابین چگونه و با همراهی چه ساختاری ارائه می‌شود؟': 'How is financing provided on Artabin?',
    'بازوی اعتباری و مالی همکار چه خدماتی برای مدیریت سرمایه در گردش و دارایی‌ها دارد؟': 'What working capital and asset-backed services are offered?',
    'این زیرساخت دیجیتال و جعبه‌ابزار مالی دارایی‌محور، خدماتی مانند تامین مالی زنجیره‌ای، توکن‌سازی دارایی‌های واقعی (RWA) و مدیریت خزانه و عملیات مالی برای هلدینگ‌ها و شرکای تجاری ارائه می‌دهد.': 'It provides supply chain finance, real-world asset (RWA) tokenization, and treasury management tools for holdings and trading partners.',
    'بازرسی فنی و کنترل کیفیت محموله پیش از تحویل چگونه انجام می‌شود؟': 'How does pre-dispatch inspection work?',
    'شرکت‌های بازرسی مستقل عضو بازارگاه، فرآیند نمونه‌برداری، آنالیز شیمیایی، تطبیق مشخصات فنی و توزین باسکول را انجام داده و گواهی کیفیت را مستقیماً در پوشه متمرکز معامله بارگذاری می‌کنند.': 'Independent inspectors check physical cargo, packaging, specs, weight, and documents—uploading signed certificates straight into the deal folder.',
    'کارتابل و پوشه متمرکز معاملات شامل چه اسنادی است؟': 'What documents live in the centralized deal cartable?',
    'تمامی اسناد هر معامله شامل پیش‌فاکتور، قرارداد، تاریخچه مذاکرات، گواهی‌های بازرسی، اسناد تامین مالی، بارنامه‌های لجستیک و رسید انبار به‌صورت منظم در یک پوشه متمرکز بایگانی می‌شود.': 'Proforma invoices, contracts, negotiation logs, inspection reports, financing records, bills of lading, and warehouse receipts.',
    'چگونه حمل‌ونقل و نگهداری کالا در انبار هماهنگ می‌شود؟': 'How are freight and warehousing coordinated?',
    'پس از نهایی‌سازی معامله، امکان هماهنگی با ناوگان لجستیک تاییدشده و انبارهای عمومی یا اختصاصی برای بارگیری، صدور رسید انبار استاندارد و رهگیری محموله تا مقصد فراهم است.': 'After deal confirmation, verified carriers and warehouses handle loading, standard receipts, and end-to-end shipment tracking.',
    'جایگاه قانونی داده‌پیام‌ها و قراردادهای دیجیتال در ایران چیست؟': 'What is the legal standing of digital records and contracts in Iran?',
    'اگر درباره وزن، کیفیت یا زمان تحویل اختلافی رخ دهد چه سازوکاری وجود دارد؟': 'How are weight, quality, or delivery disputes handled?',
    'اتکا به گزارش‌های رسمی بازرسی مستقل، تاریخچه ثبت‌شده مکاتبات و اسناد بایگانی‌شده در کارتابل متمرکز معاملات، مرجع شفاف برای بررسی و حل‌وفصل اختلافات پیش از ارجاع به مراجع قانونی است.': 'Independent inspection reports, timestamped negotiation logs, and archived deal documents serve as the transparent reference for dispute resolution.',

    // --- Privacy Page (privacy.html) ---
    'سیاست صیانت از داده‌ها و محرمانگی': 'Data Protection & Confidentiality Policy',
    'آخرین به‌روزرسانی: آذر ۱۴۰۵': 'Last updated: December 2026',
    'ویژه ذینفعان حقیقی و حقوقی': 'For Individual & Corporate Stakeholders',
    'انطباق با قانون تجارت الکترونیک ایران': 'Aligned with Iran E-Commerce Law',
    'فهرست بخش‌ها': 'Sections',
    '۱. دامنه شمول و مبانی قانونی': '1. Scope & Legal Basis',
    '۲. داده‌هایی که جمع‌آوری می‌کنیم': '2. Data We Collect',
    '۳. هدف پردازش و استفاده از داده‌ها': '3. Purpose of Processing',
    '۴. محرمانگی و اشتراک‌گذاری با اشخاص ثالث': '4. Confidentiality & Third-Party Sharing',
    '۵. امنیت، نگهداری و کوکی‌ها': '5. Security, Retention & Cookies',
    '۶. حقوق کاربران حقیقی و حقوقی': '6. User & Corporate Rights',
    '۷. سرویس‌های همکار': '7. Partner Services',
    '۸. به‌روزرسانی و تماس با واحد حقوقی': '8. Updates & Legal Contact',
    'سوالی درباره امنیت داده دارید؟': 'Questions about data security?',
    'پاسخ سوالات پرتکرار درباره محرمانگی مذاکرات و اسناد را در بخش FAQ ببینید.': 'Check our FAQ for common questions about negotiation privacy and records.',
    'خلاصه تعهدات اصلی آرتابین': 'Summary of Our Core Commitments',
    'قیمت‌های پیشنهادی، شرایط مذاکره و اسناد معاملات شما محرمانه باقی می‌ماند و هرگز فروخته نمی‌شود.': 'Your quotes, negotiation terms, and deal documents stay confidential and are never sold.',
    'جمع‌آوری و پردازش اطلاعات صرفاً در چارچوب قوانین ایران و به اندازه نیاز اجرای معامله انجام می‌شود.': 'Data is collected and processed strictly within applicable law and only as needed to execute deals.',
    'دسترسی به اسناد در کارتابل متمرکز معاملات، مبتنی بر نقش هر بازیگر و با رمزنگاری استاندارد محافظت می‌شود.': 'Deal folder access is role-based and protected with standard encryption.',
    'تذکر اجرایی (اتود طراحی)': 'Prototype Legal Notice',
    'این متن به‌عنوان پیش‌نویس تخصصی و بومی‌سازی‌شده برای اتود اولیه تهیه شده است. پیش از انتشار رسمی، تایید نهایی مشاور حقوقی آرتابین توصیه می‌شود.': 'This text is a structured draft prepared for the initial prototype. Final review by Artabin legal counsel is recommended before production launch.',
    'تماس با پشتیبانی حقوقی': 'Contact Legal Support',

    // --- Services Page (services.html) ---
    'اکوسیستم کامل معاملات فلزات': 'Complete Metals Trading Ecosystem',
    '۹ خدمت یکپارچه برای': '9 Integrated Services for',
    'معامله مطمئن': 'Trusted Trading',
    'از کشف قیمت و مذاکره اختصاصی تا تامین مالی اعتباری، بازرسی فنی، لجستیک، انبارداری و بایگانی متمرکز اسناد؛ همه در یک بستر امن.': 'From price discovery and private negotiation to financing, inspection, logistics, warehousing, and centralized records—all in one secure platform.',
    'شروع استفاده از خدمات': 'Get Started',
    'مشاهده محصولات': 'Explore Products',
    'استاندارد شفافیت': 'Transparency Standard',
    'چرخه کامل از استعلام تا تحویل': 'End-to-End RFQ to Delivery',
    'هماهنگی هم‌زمان ۶ بازیگر اصلی در کارتابل متمرکز معاملات': 'Synchronizing 6 core stakeholders inside one deal cartable',
    'فرآیند اجرایی': 'Execution Workflow',
    'مسیر یک معامله در بازارگاه آرتابین': 'How a Deal Moves on Artabin',
    'پروفایل ۳۶۰ و احراز اعتبار': '360° Profile & Verification',
    'تکمیل اطلاعات حقیقی یا حقوقی، سوابق و مدارک رسمی ذینفعان.': 'Submitting individual or corporate details, track records, and official documents.',
    'اتاق معامله و مذاکره': 'Trading Room & Negotiation',
    'ثبت درخواست در میز خرید یا فروش، مقایسه نرخ‌ها و مکاتبه اختصاصی.': 'Posting RFQs/offers, comparing quotes, and negotiating privately.',
    'تامین مالی و بازرسی': 'Financing & Inspection',
    'فعال‌سازی اعتبار با شرکای مالی و صدور گواهی کیفیت مستقل.': 'Activating credit lines with partners and issuing independent quality reports.',
    'لجستیک، انبار و کارتابل': 'Logistics, Storage & Cartable',
    'برنامه‌ریزی حمل، صدور رسید انبار و بایگانی تمام اسناد در یک پوشه.': 'Scheduling freight, issuing warehouse receipts, and archiving all records.',
    'جزئیات خدمات': 'Service Details',
    'فهرست کامل خدمات بازارگاه': 'Complete Marketplace Services',
    'محیط تخصصی کشف قیمت، ثبت درخواست خرید و عرضه، تطبیق سفارش‌ها و نهایی‌سازی معامله در لحظه برای تمام بازیگران حقیقی و حقوقی.': 'Dedicated space for price discovery, RFQ/offer matching, and real-time closing for all individual and corporate players.',
    'نمودارهای تاریخی، شاخص‌های مرجع، هوش بازار فلزات پایه و گزارش‌های تحلیلی جهت تصمیم‌سازی مبتنی بر شواهد (نیازمند اشتراک فعال).': 'Historical charts, reference benchmarks, base metals intelligence, and analytical reports (active subscription required).',
    'ارائه راهکارهای تامین مالی زنجیره‌ای، مدیریت سرمایه در گردش و ابزارهای مالی دارایی‌محور برای هلدینگ‌ها، سازمان‌ها و شرکای تجاری.': 'Supply chain financing, working capital management, and asset-backed tools for holdings, enterprises, and trading partners.',
    'نمایش کامل اعتبار، سوابق معاملاتی، گواهی‌ها و ظرفیت عملیاتی هر عضو.': 'Unified view of credit standing, trade history, certificates, and capacity for every member.',
    'کانال امن برای تبادل شرایط تجاری، پیش‌فاکتور و ثبت تاریخچه توافق‌ها.': 'Secure channel for commercial terms, proforma invoices, and auditable agreement logs.',
    'هماهنگی نمونه‌برداری، آنالیز شیمیایی، توزین و صدور گواهی استاندارد.': 'Coordinating physical sampling, packaging checks, weighing, and standard certificates.',
    'رزرو ناوگان حمل، نگهداری در انبارهای تاییدشده و رهگیری تا مقصد.': 'Booking freight trucks, verified warehouse storage, and shipment tracking to destination.',
    'اعلان‌های هوشمند، پیام‌رسانی ساختاریافته و پشتیبانی اختصاصی معاملات.': 'Smart alerts, structured messaging, and dedicated transaction support.',
    'آرشیو منظم قراردادها، بارنامه‌ها، رسیدهای انبار و گزارش‌های بازرسی در یک پوشه.': 'Organized archive of contracts, bills of lading, warehouse receipts, and inspection reports.',
    'بازوی تامین مالی و راهکارهای دارایی‌محور': 'Partner Financing & Asset-Backed Solutions',
    'تامین مالی با همراهی': 'Financing Powered by',
    'بازوی اعتباری و مالی همکار': 'Partner Credit & Financial Arm',
    'این زیرساخت دیجیتال و جعبه‌ابزار مالی دارایی‌محور برای کسب‌وکارها، هلدینگ‌ها و شبکه‌های تامین، بر مدیریت دارایی‌ها، سرمایه در گردش و توسعه روش‌های نوین تامین مالی زنجیره‌ای تمرکز دارد و خدمات خود را به‌صورت پلتفرم وب‌بیس (PWA) در اختیار شرکای تجاری قرار می‌دهد.': 'This digital asset-backed financial toolkit empowers businesses, holdings, and supply networks with asset management, working capital, and modern supply chain finance via a secure web-based (PWA) platform.',
    'تامین مالی زنجیره‌ای و سرمایه در گردش': 'Supply Chain Finance & Working Capital',
    'ابزارهایی برای سازمان‌ها و شرکای تجاری جهت مدیریت جریان مالی و تامین مالی در زنجیره تجارت با تکیه بر دارایی‌های واقعی و اطلاعات مالی.': 'Tools enabling enterprises and trading partners to manage cash flow and finance trade using real assets and financial data.',
    'توکن‌سازی دارایی‌های واقعی (RWA)': 'Real-World Asset (RWA) Tokenization',
    'ارائه راهکارهایی برای تبدیل دارایی‌های واقعی سازمان‌ها به دارایی‌ها و توکن‌های دیجیتال مبتنی بر بستر حساب و تراکنش.': 'Converting real corporate assets into digital account- and transaction-backed tokens.',
    'مدیریت خزانه و عملیات مالی': 'Treasury & Financial Operations',
    'تمرکز بر بهینه‌سازی دارایی‌ها، مدیریت خزانه و اجرای عملیات مالی برای هلدینگ‌ها و سازمان‌های بزرگ در یک بستر امن دیجیتال.': 'Optimizing assets, treasury workflows, and financial operations for holdings and large enterprises.',
    'برای آشنایی با خدمات و استفاده از راهکارهای تامین مالی به سامانه رسمی همکار مراجعه کنید.': 'Visit the official partner platform to explore financing solutions and get started.',
    '© ۱۴۰۵ آرتابین — خدمات بازارگاه آنلاین فلزات': '© 2026 Artabin — Online Metals Marketplace Services',
  };

  /* Store original Persian text per node/attr so toggling FA <-> EN is 100% lossless */
  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  const listeners = [];

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'fa';
  }

  function translateExact(str, lang) {
    if (!str) return str;
    const trimmed = str.trim();
    if (!trimmed) return str;
    if (lang === 'fa') return str;
    if (DICT[trimmed]) {
      return str.replace(trimmed, DICT[trimmed]);
    }
    return str;
  }

  let isApplying = false;

  function applyTranslations(lang, notify = true) {
    if (isApplying) return;
    isApplying = true;
    try {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';

      // Update toggle buttons
      document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
        btn.textContent = lang === 'en' ? 'FA' : 'EN';
        btn.setAttribute('aria-label', lang === 'en' ? 'تغییر زبان به فارسی' : 'Switch language to English');
        btn.setAttribute('title', lang === 'en' ? 'نسخه فارسی' : 'English version');
      });

      // Swap bilingual brand logo
      document.querySelectorAll('.brand-logo-img').forEach(img => {
        if (lang === 'en') {
          if (img.getAttribute('src') !== 'assets/artabin-logo.png') img.setAttribute('src', 'assets/artabin-logo.png');
          img.setAttribute('alt', 'ARTABIN — B2B Metals Marketplace');
        } else {
          if (img.getAttribute('src') !== 'assets/artabin-logo-fa.png') img.setAttribute('src', 'assets/artabin-logo-fa.png');
          img.setAttribute('alt', 'آرتابین — مذاکره مطمئن برای خرید');
        }
      });

      // Notify dynamic renderers FIRST (only on explicit language change)
      if (notify) {
        listeners.forEach(fn => {
          try { fn(lang); } catch (_) {}
        });
      }

      // Walk text nodes
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      nodes.forEach(node => {
        if (!origTextMap.has(node)) {
          origTextMap.set(node, node.nodeValue);
        }
        const orig = origTextMap.get(node);
        if (lang === 'fa') {
          if (node.nodeValue !== orig) node.nodeValue = orig;
        } else {
          const next = translateExact(orig, 'en');
          if (next !== orig && node.nodeValue !== next) {
            node.nodeValue = next;
          }
        }
      });

      // Translate key attributes
      const attrEls = document.querySelectorAll('[placeholder], [aria-label]');
      attrEls.forEach(el => {
        if (el.classList.contains('lang-toggle-btn')) return;
        if (!origAttrMap.has(el)) {
          origAttrMap.set(el, {
            placeholder: el.getAttribute('placeholder'),
            'aria-label': el.getAttribute('aria-label')
          });
        }
        const orig = origAttrMap.get(el);
        ['placeholder', 'aria-label'].forEach(attr => {
          if (!orig[attr]) return;
          const val = lang === 'fa' ? orig[attr] : translateExact(orig[attr], 'en');
          el.setAttribute(attr, val);
        });
      });
    } finally {
      isApplying = false;
    }
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'fa';
    localStorage.setItem(STORAGE_KEY, next);
    applyTranslations(next, true);
  }

  function injectToggle() {
    const actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.lang-toggle-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-toggle-btn';
    btn.textContent = getLang() === 'en' ? 'FA' : 'EN';
    btn.addEventListener('click', () => {
      setLang(getLang() === 'en' ? 'fa' : 'en');
    });
    actions.insertBefore(btn, actions.firstChild);
  }

  // Observe dynamic renders WITHOUT firing listeners again (prevents infinite loop!)
  let observerTimer;
  function setupObserver() {
    const observer = new MutationObserver(() => {
      if (isApplying || getLang() !== 'en') return;
      clearTimeout(observerTimer);
      observerTimer = setTimeout(() => applyTranslations('en', false), 60);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.ArtabinI18n = {
    getLang,
    setLang,
    t: (faText) => translateExact(faText, getLang()),
    onChange: (fn) => listeners.push(fn)
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectToggle();
    applyTranslations(getLang(), true);
    setupObserver();
  });
})();
