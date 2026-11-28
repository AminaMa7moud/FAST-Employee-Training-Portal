/* ============================================================
   Centralized translation dictionary.
   Technical dashboard terms remain in English inside the Arabic
   copy (with Arabic gloss where useful) because employees must
   recognise them in the real system.
   ============================================================ */

export const translations = {
  ar: {
    // Brand / shell
    "brand.name": "FAST",
    "brand.portal": "بوابة تدريب الموظفين",
    "nav.home": "الرئيسية",
    "nav.systemGuide": "طريقة استخدام السيستم",
    "nav.openSystem": "ازاي تفتح السيستم",
    "nav.cityDashboard": "داش المدينة",
    "nav.supportDashboard": "داش الدعم",
    "nav.customerCases": "الحالات الخاصة بالعملاء",
    "nav.suggestions": "الاقتراحات والأفكار",
    "nav.menu": "القائمة",
    "nav.search": "بحث",
    "nav.close": "إغلاق",

    // Toggles
    "toggle.theme": "تبديل الوضع",
    "toggle.lang": "English",

    // Footer
    "footer.text": "بوابة تدريب داخلي لموظفي FAST — للاستخدام الداخلي فقط.",
    "footer.rights": "جميع الحقوق محفوظة",

    // Home
    "home.welcome": "أهلاً بيك في FAST",
    "home.intro": "دليلك الشامل لفهم واستخدام سيستم FAST بسهولة.",
    "home.section1.title": "طريقة استخدام السيستم",
    "home.section1.desc":
      "اتعلم خطوة بخطوة إزاي تفتح السيستم وتستخدم داش المدينة وداش الدعم.",
    "home.section2.title": "الحالات الخاصة بالعملاء",
    "home.section2.desc": "شرح الحالات الخاصة وكيفية التعامل معها.",
    "home.section3.title": "عندك فكرة أو اقتراح؟",
    "home.section3.desc": "شاركنا فكرتك أو اقتراحك لتحسين العمل.",
    "home.cta": "ابدأ التعلم",

    // Common
    "common.comingSoon": "المحتوى قادم قريبًا",
    "common.comingSoonDesc":
      "سيتم إضافة هذا المحتوى قريبًا. يرجى الانتظار حتى يتم توفيره.",
    "common.prev": "السابق",
    "common.next": "التالي",
    "common.step": "خطوة",
    "common.screenshot": "صورة توضيحية",
    "common.placeholder": "مكان الصورة",
    "common.openLink": "افتح سيستم FAST",
    "common.important": "مهم",
    "common.note": "ملاحظة",

    // Pages
    "openSystem.title": "ازاي تفتح السيستم",
    "openSystem.step1": "افتح رابط السيستم",
    "openSystem.step1Desc":
      "افتح الرابط الرسمي لسيستم FAST من خلال الزر أدناه.",
    "openSystem.step2": "افتح الإعدادات",
    "openSystem.step2Desc":
      "بعد الدخول على السيستم اضغط على أيقونة Settings الموجودة بالأعلى.",
    "openSystem.step3": "Fast Login",
    "openSystem.step3Desc":
      "ابحث عن خيار Fast Login. لما تلاقيه يبقى أنت في المكان الصح. ابدأ تسجيل الدخول باسم المستخدم الخاص بيك.",
    "openSystem.step4": "افتح الداشبورد",
    "openSystem.step4Desc":
      "بعد تسجيل الدخول بنجاح، هيظهر لك الداشبورد الشخصي الخاص بيك.",
    "openSystem.hero":
      "اتعلم خطوة بخطوة إزاي تفتح سيستم FAST وتوصل للداشبورد الشخصي بتاعك.",
    "openSystem.urlLabel": "رابط السيستم الرسمي",
    "openSystem.stepsTitle": "الخطوات",
    "openSystem.step2Caption": "أيقونة الإعدادات أعلى الشاشة",
    "openSystem.step3Caption": "خيار Fast Login",
    "openSystem.step4Caption": "الداشبورد الشخصي بعد تسجيل الدخول",
    "openSystem.reminder": "متنساش تضغط START SHIFT أول ما تبدأ الشيفت.",

    // ================= CITY DASHBOARD =================
    "city.title": "داش المدينة",
    "city.hero":
      "اتعلم إزاي تستخدم داش المدينة: الأوردرات، الشات، البحث عن العملاء، المطاعم، والتقارير المالية.",
    "city.intro":
      "أول حاجة بتدخل على المدينة اللي عايز تشوف بياناتها، وهتظهر لك داشبورد المدينة بالشكل الموضح.",

    "city.orders": "Orders",
    "city.ordersDesc": "هتلاقي فيه أوردرات المدينة كلها، وعندك 5 تابات.",
    "city.newOrder": "New Order",
    "city.newOrderDesc":
      "أول ما العميل يطلب أوردر بيبقى في الخانة دي، وبيكون لسه مظهرش عند المطعم.",
    "city.processing": "Processing",
    "city.processingDesc":
      "الأوردرات اللي لسه موصلتش للعميل، سواء كانت في التحضير أو جاهزة في المطعم أو مع المندوب في الطريق للعميل.",
    "city.complete": "Complete",
    "city.completeDesc": "الأوردرات اللي وصلت للعميل.",
    "city.cancelled": "Cancelled",
    "city.cancelledDesc": "كل الأوردرات الملغية، وبيكون جنبها سبب الإلغاء.",
    "city.approved": "Approved",
    "city.approvedDesc":
      "الأوردرات اللي اتقبلت من السيستم ووصلت للمطعم بس المطعم معملش لسه تحضير. لو عايز تعرف إزاي تتعامل مع الريسيت، اضغط على الزر أدناه واختار OrdersChat.",
    "city.approvedLink": "روح لشرح OrdersChat",

    "city.restSearch": "البحث عن أوردرات مطعم معين",
    "city.restSearchDesc": "لو عايز تبحث على أوردر مطعم معين، اتبع الخطوات دي:",
    "city.restSearchStep1": "اضغط على All",
    "city.restSearchStep2": "بتظهر لك المطاعم كلها",
    "city.restSearchStep3": "ابدأ تدخل اسم المطعم",
    "city.restSearchStep4": "لما تختار المطعم",
    "city.restSearchStep5": "بيظهر لك أوردراته بس",

    "city.oldOrders": "البحث عن أوردر قديم في يوم مختلف",
    "city.oldOrdersDesc":
      "لو عايز تبحث على أوردر قديم في يوم مختلف، اتبع الخطوات دي:",
    "city.oldOrdersStep1":
      "اضغط على علامة السيرش (Search) وهتوجهك على صفحة تانية.",
    "city.oldOrdersStep2": "بعدها اضغط على علامة الفلتر (Filter).",
    "city.oldOrdersStep3": "هيظهر لك Calendar، اختار اليوم اللي أنت عايزه.",
    "city.oldOrdersStep4": "اضغط على زر تحميل (Download).",
    "city.oldOrdersStep5": "هتظهر لك أوردرات اليوم كله.",
    "city.oldOrdersNote":
      "متنساش إن الأوردرات القديمة كلها هتلاقيها في Complete و Cancelled. ولو في تاسك في يوم فات، هتلاقيه في Processing.",

    "city.ordersChat": "OrdersChat",
    "city.ordersChatDesc":
      "دي خاصة بشات اللوجيستك والدعم. لو في مشكلة وخرجت من الأوردر، تقدر ترجع لشات اللوجيستك من الداشبورد. هتلاقيه في الأرشيف لو عدّ عليه كام دقيقة، ولو لسه باعته حالًا هتلاقيه في الأكتيف.",
    "city.ordersChatActive": "Active",
    "city.ordersChatActiveDesc": "لو الرسالة لسه باعتها حالًا.",
    "city.ordersChatArchive": "Archive",
    "city.ordersChatArchiveDesc": "لو عدّ عليه كام دقيقة.",

    "city.whatsapp": "WhatsApp",
    "city.whatsappDesc": "ده الواتساب اللي في جروبات المطاعم.",

    "city.userSearch": "User Search",
    "city.userSearchDesc": "بتبحث بالرقم أو بالاسم، وبيظهرلك بيانات العميل.",
    "city.userSearchPlaceholder": "رقم الموبايل أو اسم العميل",
    "city.userSearchBtn": "بحث",
    "city.userSearchNote": "النظام هيعرض بيانات العميل بعد البحث.",

    "city.restaurant": "Restaurant",
    "city.restaurantDesc": "دي فيها داش المطاعم كلها. اللي يهمك هنا All Rest.",
    "city.allRest": "All Rest",
    "city.allRestDesc":
      "لو عايز تشوف مطاعم المدينة كلها، هتخش على All Rest. ولو عايز تعرف بيانات أي داتا للمطعم، بتختار المطعم.",
    "city.deliveryPrices": "Delivery Prices",
    "city.deliveryPricesDesc": "أسعار التوصيل الخاصة بالمطعم.",
    "city.menuEditing": "Menu Editing",
    "city.menuEditingDesc": "تعديل المنيو الخاص بالمطعم.",
    "city.restState": "Rest State",
    "city.restStateDesc":
      "هنا هتلاقي المطاعم المفتوحة والمقفولة والمشغولة عشان تتابع حالة المطعم على الأبلكيشن.",
    "city.stateOpen": "Open",
    "city.stateClosed": "Closed",
    "city.stateBusy": "Busy",

    "city.finance": "Finance & Reports",
    "city.financeDesc": "ده الأبروفات اللي مرفوعة للعملاء.",
    "city.moneyApprove": "Money Approve",
    "city.moneyApproveDesc": "التعويض أو استرداد الأموال على محفظة الأبلكيشن.",
    "city.moneyCredit": "Money Credit",
    "city.moneyCreditDesc":
      "التعويضات بس بتكون على محفظة خارجية زي إنستاباي أو فودافون كاش.",

    // Image captions — city dashboard
    "city.imgOverview": "شكل داشبورد المدينة بعد الدخول",
    "city.imgNewOrder": "تاب New Order",
    "city.imgProcessing": "تاب Processing",
    "city.imgComplete": "تاب Complete",
    "city.imgCancelled": "تاب Cancelled",
    "city.imgApproved": "تاب Approved",
    "city.imgAllList": "قائمة المطاعم بعد الضغط على All",
    "city.imgRestOrders": "أوردرات مطعم معين بعد اختياره",
    "city.imgOldSearchIcon": "علامة السيرش للبحث عن أوردر قديم",
    "city.imgOldSearchPage": "صفحة البحث بعد الضغط وعلامة الفلتر",
    "city.imgOldCalendar": "Calendar لاختيار اليوم",
    "city.imgOldDownload": "زر التحميل ونتيجة أوردرات اليوم",
    "city.imgOrdersChat": "OrdersChat — Active و Archive",
    "city.imgWhatsapp": "واتساب جروبات المطاعم",
    "city.imgUserSearch": "نتيجة البحث في User Search",
    "city.imgAllRest": "قائمة All Rest",
    "city.imgRestData": "بيانات المطعم (Delivery Prices / Menu Editing)",
    "city.imgRestState": "حالات المطعم (Open / Closed / Busy)",
    "city.imgFinance": "Finance & Reports — Money Approve vs Money Credit",
    // ================= SUPPORT DASHBOARD =================
    "support.title": "داش الدعم",
    "support.hero":
      "اتعلم إزاي تستخدم داش الدعم: الكومنتس، التحديثات، الشيفتات، Shift Swap، والـ KPI.",
    "support.intro":
      "بعد الدخول على داش الدعم، ممكن يظهرلك في الأول شوية كومنتس بسيطة، لازم تعملها Seen أو Mark as Read عشان تقدر تدخل على الداش بتاعتك.",

    "support.new": "New",
    "support.newDesc":
      "بيظهر فيه كل الكومنتس الجديدة اللي على شاتاتك اللي تيم الكوالتي بيعملها لك عشان متغلطش الغلطة دي مرة تانية. لما تلاقي كومنت، كل اللي عليك تعمله Mark as Read وخلاص.",
    "support.commentFrom": "من تيم الكوالتي",
    "support.commentSample":
      "مثال: راجع طريقة ردك على العميل في المحادثة الأخيرة، كان لازم تتأكد من رقم الأوردر الأول.",
    "support.markRead": "Mark as Read",

    "support.revised": "Revised",
    "support.revisedDesc":
      "فيها كل الكومنتس اللي شوفتها في New وعملتها Read، وموجودة عشان تقدر تراجع أخطاءك في أي وقت.",

    "support.updates": "Updates",
    "support.updatesDesc":
      "بيظهر فيه أي أبديت في السيستم، وبرضو بتعملها Seen عشان تقدر تدخل على الداش بتاعتك.",

    "support.schedule": "Schedule",
    "support.scheduleDesc":
      "بينزل فيه كل مواعيد شيفتاتك والبريك بتاعك وأيام الإجازة، وتقدر تعمل شيفت سواب مع أي حد.",

    "support.shiftSwap": "Shift Swap",
    "support.shiftSwapIntro": "عشان تعمل سواب، الموضوع سهل — اتبع الخطوات دي:",
    "support.swapStep1": "اضغط على Shift Swap",
    "support.swapStep1Desc": "من صفحة الـ Schedule.",
    "support.swapStep2": "ادخل على صفحة SWAP واضغط New Swap",
    "support.swapStep2Desc": "أول ما تخش الصفحة، هتلاقي زرار New Swap.",
    "support.swapStep3": "اختار اليوم اللي عايز تبدله",
    "support.swapStep3Desc": "أول اختيار في الفورم هو تحديد اليوم.",
    "support.swapStep4": "اختار اليوزر من Swap With",
    "support.swapStep4Desc":
      "هتلاقي يوزرات الشركة كلها، وكل اللي عليك تختار اليوزر اللي هتبدل معاه.",
    "support.swapStep5": "اكتب سبب التبديل",
    "support.swapStep5Desc":
      "بعد ما تختار اليوم واليوزر، اكتب سبب تبديل الشيفت.",
    "support.swapStep6": "اضغط Send Request",
    "support.swapStep6Desc": "كدا الطلب اتبعت خلاص.",

    "support.swapNote1": "متنساش تروح تتفق مع زميلك بالتبديل.",
    "support.swapNote2": "اعمل سواب بس لما زميلك يوافق.",
    "support.swapNote3": "بعدها روح بلّغ مس بوسي علطول.",

    "support.kpiTitle": "KPI",
    "support.kpi":
      "دا تقييمك الشهري، بتشوف فيه نسبة الـ KPI يوم بيوم. والشاطر يحقق التارجت بقى. ابدأ بقى وقابلني.",
    "support.kpiContinue":
      "دوس Continue عشان تخش على الداش بتاعتك، وهتبقى بالشكل اللي في الصورة اللي تحت.",

    "support.status": "Offline / Live",
    "support.statusDesc":
      "دي الداش بتاعتك. بمجرد ما تدوس على Offline وتخليها Live، أنت ساعتها بتدخل في عالم الشات المباشر.",
    "support.liveWarning":
      "أول ما تحوّل حالتك من Offline لـ Live، بتدخل بيئة الشات المباشر. تأكد إنك جاهز قبل التفعيل، لأنك مش هتقدر تخرج منها غير في نهاية الشيفت.",

    "support.livePlaceholder": "Understanding Your Live Chat Dashboard",
    "support.livePlaceholderDesc":
      "هنا هنشرحلك داشبورد الشات اللي بيدخلك عليه. الشرح التفصيلي هيتم إضافته قريبًا.",

    // Image captions — support dashboard
    "support.imgIntro": "شاشة الكومنتس الأولية قبل الدخول للداش",
    "support.imgNew": "تاب New",
    "support.imgRevised": "تاب Revised",
    "support.imgUpdates": "تاب Updates",
    "support.imgSchedule": "تاب Schedule",
    "support.imgSwapPage": "صفحة SWAP بعد فتحها",
    "support.imgSwapForm": "فورم New Swap (اليوم + Swap With + السبب)",
    "support.imgSwapSend": "زر Send Request",
    "support.imgKpi": "KPI Dashboard — التقييم الشهري يوم بيوم",
    "support.imgDashboard": "الداش بتاعتك بعد Continue (Offline / Live)",

    // ================= CUSTOMER CASES =================
    "cases.title": "الحالات الخاصة بالعملاء",
    "cases.intro":
      "هنا هنشرح الحالات الخاصة بالعملاء وإزاي تتعامل معاها خطوة بخطوة.",
    "cases.placeholderTitle": "الحالات قادمة قريبًا",
    "cases.placeholderDesc":
      "لم يتم توفير الحالات الحقيقية بعد. الكروت اللي تحت دي مجرد نموذج لشكل الحالة اللي هتظهر، وهتتبدل بالحالات الفعلية قريبًا.",

    "cases.templateTitle": "شكل الحالة",
    "cases.templateDesc": "كل حالة هتظهر في كارت فيه البيانات الأساسية:",
    "cases.badgeTemplate": "نموذج",

    "cases.tplTitle": "عنوان الحالة",
    "cases.tplDesc": "وصف مختصر للحالة، بيوضح إيه اللي حصل وإيه المشكلة.",
    "cases.tplWhen": "متى تحدث؟",
    "cases.tplWhenValue": "الظروف اللي بتحصل فيها الحالة دي.",
    "cases.tplAction": "الإجراء المطلوب",
    "cases.tplActionValue": "الخطوة الأساسية اللي المفروض تتعمل لحل الحالة.",

    "cases.howTitle": "إزاي تستخدم الصفحة",
    "cases.howDesc": "لما تقرأ أي حالة، اتبع الخطوات دي:",
    "cases.howStep1": "اقرأ عنوان الحالة والوصف",
    "cases.howStep1Desc": "افهم الحالة كويس قبل ما تبدأ تتصرف.",
    "cases.howStep2": "راجع متى تحدث",
    "cases.howStep2Desc": "اعرف إيه الظروف اللي بتخلي الحالة دي تحصل.",
    "cases.howStep3": "اتبع الإجراء المطلوب",
    "cases.howStep3Desc":
      "كل حالة هيكون فيها خطوات معالجة واضحة، اتبعها بالترتيب.",
    "cases.howStep4": "راجع الملاحظات المهمة",
    "cases.howStep4Desc":
      "في كل حالة هتلاقي ملاحظات مهمة، اقراها عشان متكررش نفس الغلط.",

    // ================= SUGGESTIONS =================
    "suggestions.title": "عندك فكرة أو اقتراح؟",
    "suggestions.intro": "شاركنا فكرتك أو اقتراحك لتحسين العمل. اقتراحك بيفرق.",
    "suggestions.name": "اسم الموظف",
    "suggestions.team": "الفريق",
    "suggestions.teamCS": "Customer Service",
    "suggestions.teamOrders": "Orders Follow-up",
    "suggestions.suggestionTitle": "عنوان الاقتراح",
    "suggestions.category": "نوع الاقتراح",
    "suggestions.catSystem": "System Improvement",
    "suggestions.catWorkflow": "Workflow Improvement",
    "suggestions.catFeature": "New Feature",
    "suggestions.catGeneral": "General Suggestion",
    "suggestions.desc": "وصف الاقتراح",
    "suggestions.submit": "إرسال الاقتراح",
    "suggestions.success": "تم إرسال اقتراحك بنجاح!",
    "suggestions.successNote":
      "ملاحظة: هذه نسخة تجريبية، الإرسال الفعلي يتطلب ربط قاعدة بيانات.",
    "suggestions.required": "هذا الحقل مطلوب",
    "suggestions.selectPlaceholder": "اختر...",
    "suggestions.demoNote":
      "هذا النموذج للعرض فقط — لن يتم حفظ البيانات في أي مكان حاليًا.",

    // Not found
    "notfound.title": "الصفحة غير موجودة",
    "notfound.desc": "الصفحة التي تبحث عنها غير موجودة.",

    // ================= SYSTEM GUIDE (landing) =================
    "guide.title": "طريقة استخدام السيستم",
    "guide.hero":
      "دليل شامل بيغطي كل مراحل استخدام سيستم FAST — من فتح السيستم لحد الداشبورد والدعم.",
    "guide.intro":
      "القسم ده مقسّم لـ 3 مراحل أساسية. ابدأ بالمرحلة الأولى وامشي بالترتيب عشان تجمع كل المهارات اللي محتاجها.",
    "guide.sectionsTitle": "مراحل الدليل",
    "guide.card1Desc":
      "خطوات فتح سيستم FAST وتسجيل الدخول والوصول للداشبورد الشخصي.",
    "guide.card2Desc":
      "شرح داش المدينة: الأوردرات، الشات، البحث عن العملاء، المطاعم، والتقارير المالية.",
    "guide.card3Desc":
      "شرح داش الدعم: الكومنتس، التحديثات، Schedule، Shift Swap، وKPI.",
    "guide.openCta": "افتح الشرح",
    "guide.visited": "تمت الزيارة",
    "guide.tipTitle": "ابدأ من الأول",
    "guide.tipText":
      "اتعلم المراحل بالترتيب عشان تبني فهم متكامل. تقدر ترجع لأي مرحلة في أي وقت من القائمة الجانبية.",
  },

  en: {
    // Brand / shell
    "brand.name": "FAST",
    "brand.portal": "Employee Training Portal",
    "nav.home": "Home",
    "nav.systemGuide": "System Guide",
    "nav.openSystem": "How to Open the System",
    "nav.cityDashboard": "City Dashboard",
    "nav.supportDashboard": "Support Dashboard",
    "nav.customerCases": "Special Customer Cases",
    "nav.suggestions": "Suggestions & Ideas",
    "nav.menu": "Menu",
    "nav.search": "Search",
    "nav.close": "Close",

    // Toggles
    "toggle.theme": "Toggle theme",
    "toggle.lang": "العربية",

    // Footer
    "footer.text":
      "Internal training portal for FAST employees — internal use only.",
    "footer.rights": "All rights reserved",

    // Home
    "home.welcome": "Welcome to FAST",
    "home.intro":
      "Your complete guide to understanding and using the FAST system with ease.",
    "home.section1.title": "System Guide",
    "home.section1.desc":
      "Learn step by step how to open the system and use the City and Support dashboards.",
    "home.section2.title": "Special Customer Cases",
    "home.section2.desc":
      "Explanations of special cases and how to handle them.",
    "home.section3.title": "Have an idea or suggestion?",
    "home.section3.desc": "Share your idea or suggestion to improve the work.",
    "home.cta": "Start Learning",

    // Common
    "common.comingSoon": "Content coming soon",
    "common.comingSoonDesc":
      "This content will be added soon. Please check back later.",
    "common.prev": "Previous",
    "common.next": "Next",
    "common.step": "Step",
    "common.screenshot": "Screenshot",
    "common.placeholder": "Image placeholder",
    "common.openLink": "Open FAST System",
    "common.important": "Important",
    "common.note": "Note",

    // Pages
    "openSystem.title": "How to Open the System",
    "openSystem.step1": "Open the system link",
    "openSystem.step1Desc":
      "Open the official FAST system link using the button below.",
    "openSystem.step2": "Open Settings",
    "openSystem.step2Desc":
      "After entering the system, click the Settings icon at the top.",
    "openSystem.step3": "Fast Login",
    "openSystem.step3Desc":
      "Look for the Fast Login option. When you find it, you are in the right place. Start logging in using your own employee username.",
    "openSystem.step4": "Access your dashboard",
    "openSystem.step4Desc":
      "After logging in successfully, your personal dashboard will appear.",
    "openSystem.hero":
      "Learn step by step how to open the FAST system and reach your personal dashboard.",
    "openSystem.urlLabel": "Official system link",
    "openSystem.stepsTitle": "Steps",
    "openSystem.step2Caption": "Settings icon at the top of the screen",
    "openSystem.step3Caption": "Fast Login option",
    "openSystem.step4Caption": "Personal dashboard after login",
    "openSystem.reminder":
      "Do not forget to click START SHIFT as soon as you start your shift.",

    // ================= CITY DASHBOARD =================
    "city.title": "City Dashboard",
    "city.hero":
      "Learn how to use the City Dashboard: orders, chat, user search, restaurants, and financial reports.",
    "city.intro":
      "First, enter the city whose data you want to view, and the city's dashboard will appear as shown.",

    "city.orders": "Orders",
    "city.ordersDesc": "This contains all orders in the city, with 5 tabs.",
    "city.newOrder": "New Order",
    "city.newOrderDesc":
      "When a customer places a new order, it initially appears here and has not yet appeared at the restaurant.",
    "city.processing": "Processing",
    "city.processingDesc":
      "Orders that have not yet reached the customer — whether being prepared, ready at the restaurant, or with the driver on the way to the customer.",
    "city.complete": "Complete",
    "city.completeDesc": "Orders that have been delivered to the customer.",
    "city.cancelled": "Cancelled",
    "city.cancelledDesc":
      "All cancelled orders, with the cancellation reason shown beside each order.",
    "city.approved": "Approved",
    "city.approvedDesc":
      "Orders that were accepted by the system and reached the restaurant, but the restaurant hasn't started preparing them yet. To learn how to handle the receipt, click the button below and choose OrdersChat.",
    "city.approvedLink": "Go to OrdersChat explanation",

    "city.restSearch": "Searching for orders from a specific restaurant",
    "city.restSearchDesc":
      "If you need to search for a specific restaurant's orders, follow these steps:",
    "city.restSearchStep1": "Click All",
    "city.restSearchStep2": "All restaurants will appear",
    "city.restSearchStep3": "Start typing the restaurant name",
    "city.restSearchStep4": "When you select the restaurant",
    "city.restSearchStep5": "Only its orders will be displayed",

    "city.oldOrders": "Searching for an old order on a different day",
    "city.oldOrdersDesc":
      "If you need to search for an old order on a different day, follow these steps:",
    "city.oldOrdersStep1":
      "Click the Search icon; it will take you to another page.",
    "city.oldOrdersStep2": "Then click the Filter icon.",
    "city.oldOrdersStep3": "A Calendar will appear; select the day you want.",
    "city.oldOrdersStep4": "Click the Download button.",
    "city.oldOrdersStep5": "That day's orders will be displayed.",
    "city.oldOrdersNote":
      "Don't forget that old orders are always in Complete and Cancelled. If there's a task from a previous day, you'll find it in Processing.",

    "city.ordersChat": "OrdersChat",
    "city.ordersChatDesc":
      "This is related to Logistics and Support chat. If there is an issue and you leave the order, you can return to the Logistics chat from the dashboard. You'll find it in the Archive if several minutes have passed, or in Active if you just sent it.",
    "city.ordersChatActive": "Active",
    "city.ordersChatActiveDesc": "If the message was just sent recently.",
    "city.ordersChatArchive": "Archive",
    "city.ordersChatArchiveDesc": "If several minutes have passed.",

    "city.whatsapp": "WhatsApp",
    "city.whatsappDesc": "This is the WhatsApp used for restaurant groups.",

    "city.userSearch": "User Search",
    "city.userSearchDesc":
      "Search by phone number or name, and the customer's information will appear.",
    "city.userSearchPlaceholder": "Phone number or customer name",
    "city.userSearchBtn": "Search",
    "city.userSearchNote":
      "The system will display the customer's information after searching.",

    "city.restaurant": "Restaurant",
    "city.restaurantDesc":
      "This contains all restaurant dashboards. What matters here is All Rest.",
    "city.allRest": "All Rest",
    "city.allRestDesc":
      "If you want to view all restaurants in the city, go to All Rest. To see any data for a restaurant, select it.",
    "city.deliveryPrices": "Delivery Prices",
    "city.deliveryPricesDesc": "The restaurant's delivery pricing.",
    "city.menuEditing": "Menu Editing",
    "city.menuEditingDesc": "Editing the restaurant's menu.",
    "city.restState": "Rest State",
    "city.restStateDesc":
      "Here you'll find restaurants that are Open, Closed, or Busy, so you can follow up on the restaurant's status in the application.",
    "city.stateOpen": "Open",
    "city.stateClosed": "Closed",
    "city.stateBusy": "Busy",

    "city.finance": "Finance & Reports",
    "city.financeDesc": "These are the approvals uploaded for customers.",
    "city.moneyApprove": "Money Approve",
    "city.moneyApproveDesc":
      "Compensation or refund credited to the application wallet.",
    "city.moneyCredit": "Money Credit",
    "city.moneyCreditDesc":
      "Compensation credited to an external wallet such as InstaPay or Vodafone Cash.",

    // Image captions — city dashboard
    "city.imgOverview": "City dashboard after entering",
    "city.imgNewOrder": "New Order tab",
    "city.imgProcessing": "Processing tab",
    "city.imgComplete": "Complete tab",
    "city.imgCancelled": "Cancelled tab",
    "city.imgApproved": "Approved tab",
    "city.imgAllList": "Restaurants list after clicking All",
    "city.imgRestOrders": "A specific restaurant's orders after selecting it",
    "city.imgOldSearchIcon": "Search icon for old-order search",
    "city.imgOldSearchPage": "Search page after clicking, and the Filter icon",
    "city.imgOldCalendar": "Calendar to pick a day",
    "city.imgOldDownload": "Download button and the day's orders",
    "city.imgOrdersChat": "OrdersChat — Active and Archive",
    "city.imgWhatsapp": "WhatsApp restaurant groups",
    "city.imgUserSearch": "User Search result",
    "city.imgAllRest": "All Rest list",
    "city.imgRestData": "Restaurant data (Delivery Prices / Menu Editing)",
    "city.imgRestState": "Restaurant states (Open / Closed / Busy)",
    "city.imgFinance": "Finance & Reports — Money Approve vs Money Credit",

    // ================= SUPPORT DASHBOARD =================
    "support.title": "Support Dashboard",
    "support.hero":
      "Learn how to use the Support Dashboard: comments, updates, schedules, Shift Swap, and KPI.",
    "support.intro":
      "After entering the Support Dashboard, a few comments may appear first. You must mark them as Seen or Mark as Read before you can access your dashboard.",

    "support.new": "New",
    "support.newDesc":
      "Shows all new comments added to your chats by the Quality Team, so you don't repeat the mistake. When a comment arrives, all you have to do is Mark as Read.",
    "support.commentFrom": "From the Quality Team",
    "support.commentSample":
      "Example: Review how you replied to the customer in the last conversation; you should have confirmed the order number first.",
    "support.markRead": "Mark as Read",

    "support.revised": "Revised",
    "support.revisedDesc":
      "Contains all comments you saw in New and marked as Read, kept so you can review your mistakes at any time.",

    "support.updates": "Updates",
    "support.updatesDesc":
      "Shows any system updates. You also mark them as Seen before you can access your dashboard.",

    "support.schedule": "Schedule",
    "support.scheduleDesc":
      "Shows all your shift times, breaks, and days off. You can also request a Shift Swap with anyone.",

    "support.shiftSwap": "Shift Swap",
    "support.shiftSwapIntro": "Doing a swap is easy — follow these steps:",
    "support.swapStep1": "Click Shift Swap",
    "support.swapStep1Desc": "From the Schedule page.",
    "support.swapStep2": "Open the SWAP page and click New Swap",
    "support.swapStep2Desc":
      "As soon as you open the page, you'll find the New Swap button.",
    "support.swapStep3": "Select the day you want to exchange",
    "support.swapStep3Desc": "The first field in the form is the day.",
    "support.swapStep4": "Choose the user from Swap With",
    "support.swapStep4Desc":
      "You'll see all company users — just select the user you want to swap with.",
    "support.swapStep5": "Write the reason for the swap",
    "support.swapStep5Desc":
      "After choosing the day and the user, write the reason for the shift exchange.",
    "support.swapStep6": "Click Send Request",
    "support.swapStep6Desc": "The request is now sent.",

    "support.swapNote1":
      "Don't forget to contact your colleague and agree on the swap.",
    "support.swapNote2":
      "Only complete the swap after your colleague approves.",
    "support.swapNote3": "Then inform Ms. Bousi immediately.",

    "support.kpiTitle": "KPI",
    "support.kpi":
      "This is your monthly evaluation — you can see your KPI percentage day by day. Hit the target and we'll see you!",
    "support.kpiContinue":
      "Click Continue to enter your dashboard — it will look like the screenshot below.",

    "support.status": "Offline / Live",
    "support.statusDesc":
      "This is your dashboard. As soon as you switch from Offline to Live, you enter the live chat world.",
    "support.liveWarning":
      "As soon as you switch from Offline to Live, you enter the live chat environment. Make sure you're ready before activating it — you won't be able to leave until your shift ends.",

    "support.livePlaceholder": "Understanding Your Live Chat Dashboard",
    "support.livePlaceholderDesc":
      "Here we'll explain the chat dashboard you'll enter. A detailed explanation will be added soon.",

    // Image captions — support dashboard
    "support.imgIntro":
      "Initial comments screen before accessing the dashboard",
    "support.imgNew": "New tab",
    "support.imgRevised": "Revised tab",
    "support.imgUpdates": "Updates tab",
    "support.imgSchedule": "Schedule tab",
    "support.imgSwapPage": "SWAP page after opening",
    "support.imgSwapForm": "New Swap form (day + Swap With + reason)",
    "support.imgSwapSend": "Send Request button",
    "support.imgKpi": "KPI Dashboard — monthly evaluation day by day",
    "support.imgDashboard": "Your dashboard after Continue (Offline / Live)",

    // ================= CUSTOMER CASES =================
    "cases.title": "Special Customer Cases",
    "cases.intro":
      "Here we explain special customer cases and how to handle them step by step.",
    "cases.placeholderTitle": "Cases coming soon",
    "cases.placeholderDesc":
      "The actual cases have not been provided yet. The cards below are just a sample of the layout that will be used; they will be replaced with the real cases soon.",

    "cases.templateTitle": "Case layout",
    "cases.templateDesc":
      "Each case will appear in a card containing the key information:",
    "cases.badgeTemplate": "Template",

    "cases.tplTitle": "Case title",
    "cases.tplDesc":
      "A short description of the case — what happened and what the issue is.",
    "cases.tplWhen": "When does it happen?",
    "cases.tplWhenValue": "The situations in which this case occurs.",
    "cases.tplAction": "Required action",
    "cases.tplActionValue":
      "The main step that should be taken to handle the case.",

    "cases.howTitle": "How to use this page",
    "cases.howDesc": "When you read any case, follow these steps:",
    "cases.howStep1": "Read the case title and description",
    "cases.howStep1Desc": "Understand the case well before you start acting.",
    "cases.howStep2": "Check when it happens",
    "cases.howStep2Desc": "Know the situations that trigger this case.",
    "cases.howStep3": "Follow the required action",
    "cases.howStep3Desc":
      "Each case includes clear handling steps — follow them in order.",
    "cases.howStep4": "Review the important notes",
    "cases.howStep4Desc":
      "Every case has important notes — read them so you don't repeat the same mistake.",

    // ================= SUGGESTIONS =================
    "suggestions.title": "Have an idea or suggestion?",
    "suggestions.intro":
      "Share your idea or suggestion to improve the work. Your input matters.",
    "suggestions.name": "Employee name",
    "suggestions.team": "Team",
    "suggestions.teamCS": "Customer Service",
    "suggestions.teamOrders": "Orders Follow-up",
    "suggestions.suggestionTitle": "Suggestion title",
    "suggestions.category": "Suggestion category",
    "suggestions.catSystem": "System Improvement",
    "suggestions.catWorkflow": "Workflow Improvement",
    "suggestions.catFeature": "New Feature",
    "suggestions.catGeneral": "General Suggestion",
    "suggestions.desc": "Suggestion description",
    "suggestions.submit": "Submit suggestion",
    "suggestions.success": "Your suggestion was submitted successfully!",
    "suggestions.successNote":
      "Note: this is a demo version; real submission requires backend integration.",
    "suggestions.required": "This field is required",
    "suggestions.selectPlaceholder": "Select...",
    "suggestions.demoNote":
      "This form is for demonstration only — data is not saved anywhere yet.",

    "notfound.title": "Page not found",
    "notfound.desc": "The page you are looking for does not exist.",

    // ================= SYSTEM GUIDE (landing) =================
    "guide.title": "System Guide",
    "guide.hero":
      "A complete guide covering every stage of using the FAST system — from opening the system to the dashboards and support.",
    "guide.intro":
      "This section is split into 3 main stages. Start with the first and go in order to build all the skills you need.",
    "guide.sectionsTitle": "Guide stages",
    "guide.card1Desc":
      "Steps to open the FAST system, log in, and reach your personal dashboard.",
    "guide.card2Desc":
      "City Dashboard explained: orders, chat, user search, restaurants, and financial reports.",
    "guide.card3Desc":
      "Support Dashboard explained: comments, updates, Schedule, Shift Swap, and KPI.",
    "guide.openCta": "Open guide",
    "guide.visited": "Visited",
    "guide.tipTitle": "Start from the beginning",
    "guide.tipText":
      "Learn the stages in order to build a complete understanding. You can return to any stage at any time from the sidebar.",
  },
};
