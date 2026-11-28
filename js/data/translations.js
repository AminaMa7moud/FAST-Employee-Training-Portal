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
    "support.openLiveGuide": "افتح شرح Support Chat Dashboard",

    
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

    // ================= SUPPORT CHAT DASHBOARD (LIVE) =================
    "live.title": "Support Chat Dashboard",
    "live.hero":
      "دليلك الشامل لشرح داشبورد الشات اللي بتدخله بعد ما تحوّل حالتك لـ Live.",
    "live.intro":
      "أول ما تحوّل حالتك من Offline لـ Live، بتدخل على Support Chat Dashboard. هنا هتلاقي كل عميل داخل يستفسر عن أوردر — هتلاقي الريسيت بتاعه وكل الأدوات اللي محتاجها للتعامل معاه.",
    "live.imgReceipt": "شكل الريسيت داخل الشات",

    // Order Info
    "live.orderInfo": "Order Info",
    "live.orderInfoDesc":
      "هنا بيظهر كل بيانات العميل على الأوردر، وكمان عندك اسم ورقم الطيار اللي متعين على الأوردر.",
    "live.imgOrderInfo": "Order Info — بيانات العميل والطيار",

    // Order (right)
    "live.orderRight": "الأوردر اللي العميل طالبه",
    "live.orderRightDesc":
      "على اليمين هتلاقي الأوردر اللي العميل طالبه بتفاصيله.",
    "live.imgOrderRight": "الأوردر على اليمين",
    "live.fullReceiptDesc":
      "لو عايز تشوف الريسيت كامل زي اللي بيظهر للمطعم، اضغط على الأيقونة الموضحة في الصورة اللي تحت.",
    "live.imgFullReceiptIcon": "أيقونة عرض الريسيت كامل",
    "live.imgFullReceipt": "الريسيت الكامل زي ما بيظهر للمطعم",

    // Order Actions
    "live.orderActions": "Order Actions",
    "live.orderActionsDesc":
      "هنا بتلاقي كل الإجراءات اللي ممكن تعملها على الأوردر.",
    "live.imgOrderActions": "قائمة Order Actions",

    // Cancel Order
    "live.cancelOrder": "إلغاء الأوردر",
    "live.cancelOrderDesc": "لما تختار إلغاء الأوردر، بتختار حسب حالة الإلغاء:",
    "live.cancelReason1Label": "رغبة عميل",
    "live.cancelReason1Desc":
      "لو العميل عايز يلغي برغبته، بتختار (أخرى) وتكتب في التفاصيل (رغبة عميل).",
    "live.cancelReason2Label": "خرج للتوصيل",
    "live.cancelReason2Desc": "لو المندوب قالك إنه في الطريق للعميل.",
    "live.cancelReason3Label": "جاهز للطيار",
    "live.cancelReason3Desc":
      "لو المطعم مش عامل Ready وقالك الأوردر جاهز، فبتعمله جاهز من عندك.",
    "live.cancelReadyNote":
      "خد بالك: لما تعمل (جاهز للطيار)، بيظهر اسم اللي عمل Ready.",
    "live.imgCancelOrder": "اختيارات Cancel Order",

    // Create Task
    "live.createTask": "Create Task",
    "live.createTaskDesc":
      "بتستخدمها لو المطعم طلّع الأوردر ناقص، فبنبعت مندوب تاني على نفس الأوردر، وإحنا اللي بنكتب التفاصيل بنفسنا للمندوب وكمان بنحدد سعر التوصيل.",
    "live.createTaskRule1":
      "بتكتب تفاصيل ليه عملت التاسك، وخد بالك من اللي بتكتبه.",
    "live.createTaskRule2": "بعدها اختار المندوب اللي هيوصل لمين الأول.",
    "live.createTaskRule3": "وركّز تعمل التاسك محمّل على مين.",
    "live.createTaskPricing":
      "لو تاسك تبديل دبلر السعر — يعني لو التوصيل 30 هيبقى 60. أما لو تاسك نواقص فهيبقى بسعر توصيل عادي.",
    "live.imgCreateTask": "نموذج Create Task",

    // Order Time
    "live.orderTime": "Order Time",
    "live.orderTimeDesc":
      "دي بتجبلك الوقت اللي خده الأوردر عمومًا — من حيث أخذ وقت قد إيه وهو في التحضير، ووقت قد إيه في الطريق، واتسلم إمتى، وهكذا.",
    "live.imgOrderTime": "Order Time",

    // Action
    "live.action": "Action",
    "live.actionDesc":
      "لو عميل دخل شات ولقيته مثلًا نصاب وبيحور، وانت قفلت معاه، عشان اللي بعدك يكون فاهم انت عملت إيه مع العميل — اكتب في الأكشن اللي انت عملته مع العميل، بحيث كل حاجة تبقى واضحة للي بعدك. وبرضو لو تم التواصل مع العميل واتساب لتوضيح صورة، أو تم التواصل مع العميل تليفون، بيتم شرح ما تم مع العميل.",
    "live.imgAction": "كتابة الإجراء في Action",

    // Edit Tel
    "live.editTel": "Edit Tel",
    "live.editTelDesc":
      "لو عميل عايز يغير رقمه على الأوردر، بنختار الاختيار دا ونضيف الرقم، وهتلاقي الرقم اتغير على الأوردر.",
    "live.imgEditTel": "Edit Tel",

    // Chat & Customer
    "live.chatCustomer": "Chat & Customer",

    "live.orderChat": "Order Chat",
    "live.orderChatDesc": "دا الشات اللي بينك وبين اللوجيستك على الأوردر دا.",
    "live.imgOrderChat": "Order Chat",

    "live.chat": "Chat",
    "live.chatDesc": "شات العميل خاص بتيم الداش.",
    "live.imgChat": "Chat — شات العميل",

    "live.ordersHistory": "Orders",
    "live.ordersHistoryDesc": "دا أوردرات العميل القديمة.",
    "live.imgOrdersHistory": "أوردرات العميل القديمة",

    "live.orderStatus": "حالة الأوردر",
    "live.orderStatusDesc":
      "دي نفس الحاجات اللي موجودة في Order Actions — خرج للتوصيل، تم التوصيل، إلغاء، إلخ. وانت اللي بتقدر تتحكم فيها. مثلًا لو مطعم محتاج يعمل أبديت على الأوردر إنه ريدي، ممكن نعملها من خلال حالة الأوردر هنا.",
    "live.pickupToDeliveryTitle": "مثال: تحويل أوردر من استلام فرع إلى توصيل",
    "live.pickupToDeliveryDesc":
      "نفترض إن في عميل طالب أوردر استلام فرع، ودخل للدعم وقال إنه عايزه توصيل — هنعمل إيه؟ هتخش على حالة الأوردر، هيظهرلك (تحويل الأوردر توصيل)، وكل اللي هتعمله:",
    "live.pickupStep1": "تختار عنوان العميل.",
    "live.pickupStep2": "تعمل إرسال.",
    "live.pickupStep3": "تبلغ اللوجيستك يعين مندوب على الأوردر.",
    "live.creditNoDelivery":
      "خد بالك: لو الأوردر كريدت، مينفعش يتحول توصيل لأنه بالفعل اتدفع تمنه.",
    "live.imgOrderStatus": "حالة الأوردر + تحويل توصيل",

    "live.deliveryChat": "Delivery Chat",
    "live.deliveryChatDesc":
      "دا الشات بين المندوب ودعم اللوجيستك، خاص بيهم فقط، ومش متاح اكسس ليك.",

    "live.addDeliveryNote": "Add Delivery Note",
    "live.addDeliveryNoteDesc":
      "لو عايز تبلغ المندوب حاجة مهمة — زي إن العميل عايز يغير رقمه، أو العميل طالب تزويد — بتستخدم الخيار دا.",
    "live.imgAddDeliveryNote": "Add Delivery Note",

    // Money & Fees
    "live.moneyFees": "Money & Fees",
    "live.moneyFeesDesc": "لو عايز تعوّض عميل، عندك طريقتين للتعويض:",
    "live.moneyApprove": "Send money approve",
    "live.moneyApproveDesc": "لو عايز يتعوّض على محفظة الأبلكيشن.",
    "live.creditApprove": "Send credit approve",
    "live.creditApproveDesc":
      "لو عايز على محفظة تانية — سواء إنستاباي، محفظة إلكترونية، أو فيزا.",
    "live.moneyNote1": "ركّز في البيانات كويس واحسب المبلغ كويس جدًا.",
    "live.moneyNote2": "ركّز هو محمّل على مين.",
    "live.moneyNote3":
      "لو أوردر ملغي وهو كريدت، فبيبقى محمّل على فاست مش المطعم.",
    "live.moneySteps":
      "اختار وسيلة الإرسال الأول، وبعد كده ابدأ ضيف بيانات الإرسال.",
    "live.imgMoneyApprove": "Send money approve",
    "live.imgCreditApprove": "Send credit approve",

    "live.fastGoDesc":
      "الـ FAST GO معناه إن إحنا اللي بنوصل لنفسنا. أما لو لقيت في الريسيت (Market place)، اعرف ساعتها إن المطعم هو اللي بيوصل لنفسه.",
    "live.imgFastGo": "FAST GO vs Market place",

    // User Info
    "live.userInfo": "User Info",
    "live.userInfoDesc":
      "بيظهر بيانات العميل هنا، وفي حاجات متكررة — خد بالك، هنتكلم على أهمهم بس.",
    "live.imgUserInfo": "User Info",

    "live.fastWallet": "Fast Wallet",
    "live.fastWalletDesc":
      "دي محفظة العميل الشخصية، هتقدر تشوف فيها كام، وصرف قد إيه، ونزل فيها كام.",
    "live.imgFastWallet": "Fast Wallet",

    "live.editPhoneNumber": "Edit Phone Number",
    "live.editPhoneNumberDesc":
      "لو عميل قالك إنه عايز يغير رقم موبايله من على الأكونت نفسه، بنعمله من الاختيار دا.",
    "live.imgEditPhoneNumber": "Edit Phone Number",

    // Update Chat Type
    "live.updateChatType": "Update Chat Type",
    "live.updateChatTypeDesc":
      "تايب الشات دا هو نوع الشات اللي دخلك وانت حليت معاه على إيه، وبتختاره على حسب العميل كان استفساره إيه. ودي تايب الشات كلها اللي عندنا.",
    "live.imgUpdateChatType": "Update Chat Type",

    // WhatsApp
    "live.whatsapp": "WhatsApp",
    "live.whatsappDesc":
      "دا واتساب الخاص بالمطعم اللي العميل دا بيستفسر عنه، واحنا بنسهّلها عليك، ولسه في تحديثات أكتر قدام عشان نغطي كل المطاعم اللي على السيستم.",
    "live.imgWhatsapp": "WhatsApp الخاص بالمطعم",

    // More Action
    "live.moreAction": "More Action",
    "live.moreActionDesc":
      "في القسم دا مش هتستخدم غير أوبشن واحد بس، وهو Allow image upload.",
    "live.imgAllowImageUpload":
      "Allow image upload — بيخلي العميل يقدر يبعت صورة وهو في الشات",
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
    "support.openLiveGuide": "Open the Support Chat Dashboard guide",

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

    // ================= SUPPORT CHAT DASHBOARD (LIVE) =================
    "live.title": "Support Chat Dashboard",
    "live.hero":
      "A complete guide to the chat dashboard you enter after switching your status to Live.",
    "live.intro":
      "As soon as you switch from Offline to Live, you enter the Support Chat Dashboard. Here you'll find every customer asking about an order — the receipt and all the tools you need to handle them.",
    "live.imgReceipt": "Receipt inside the chat",

    "live.orderInfo": "Order Info",
    "live.orderInfoDesc":
      "This shows all the customer's order information, plus the name and number of the assigned driver.",
    "live.imgOrderInfo": "Order Info — customer and driver",

    "live.orderRight": "The order the customer placed",
    "live.orderRightDesc":
      "On the right you'll find the order the customer placed with its details.",
    "live.imgOrderRight": "The order on the right",
    "live.fullReceiptDesc":
      "If you want to view the receipt in full — the same one shown to the restaurant — click the icon shown in the image below.",
    "live.imgFullReceiptIcon": "Show full receipt icon",
    "live.imgFullReceipt": "The full receipt as shown to the restaurant",

    "live.orderActions": "Order Actions",
    "live.orderActionsDesc":
      "Here you'll find all the actions you can perform on the order.",
    "live.imgOrderActions": "Order Actions menu",

    "live.cancelOrder": "Cancel Order",
    "live.cancelOrderDesc":
      "When you choose Cancel Order, you select based on the cancellation case:",
    "live.cancelReason1Label": "Customer request",
    "live.cancelReason1Desc":
      "If the customer wants to cancel voluntarily, choose (Other) and write (Customer request) in the details.",
    "live.cancelReason2Label": "Out for delivery",
    "live.cancelReason2Desc":
      "If the driver told you he's on the way to the customer.",
    "live.cancelReason3Label": "Ready for driver",
    "live.cancelReason3Desc":
      "If the restaurant didn't mark it Ready and told you the order is ready, you mark it ready on your end.",
    "live.cancelReadyNote":
      "Note: when you mark (Ready for driver), the name of whoever set it Ready will appear.",
    "live.imgCancelOrder": "Cancel Order options",

    "live.createTask": "Create Task",
    "live.createTaskDesc":
      "Used when the restaurant hands over an incomplete order — we send another driver on the same order, write the details ourselves for the driver, and set the delivery fee.",
    "live.createTaskRule1":
      "Write the reason you created the task — be careful what you write.",
    "live.createTaskRule2":
      "Then choose the driver — who will reach whom first.",
    "live.createTaskRule3": "Focus on who the task is loaded on.",
    "live.createTaskPricing":
      "For a swap task the price doubles — e.g. if delivery is 30, it becomes 60. For an items-missing task, it's a normal delivery fee.",
    "live.imgCreateTask": "Create Task form",

    "live.orderTime": "Order Time",
    "live.orderTimeDesc":
      "Shows the total time the order took — how long it was in preparation, how long on the road, when it was delivered, and so on.",
    "live.imgOrderTime": "Order Time",

    "live.action": "Action",
    "live.actionDesc":
      "If a customer comes into chat and, say, is manipulative or evasive, and you close with them — write in Action what you did with the customer so the next person understands. Also, if the customer was contacted via WhatsApp to clarify a photo, or contacted by phone, describe what happened with them.",
    "live.imgAction": "Writing an action",

    "live.editTel": "Edit Tel",
    "live.editTelDesc":
      "If the customer wants to change their number on the order, choose this option, add the number, and the number on the order will be updated.",
    "live.imgEditTel": "Edit Tel",

    "live.chatCustomer": "Chat & Customer",

    "live.orderChat": "Order Chat",
    "live.orderChatDesc":
      "The chat between you and Logistics about this order.",
    "live.imgOrderChat": "Order Chat",

    "live.chat": "Chat",
    "live.chatDesc": "The customer's chat, owned by the dashboard team.",
    "live.imgChat": "Chat — customer chat",

    "live.ordersHistory": "Orders",
    "live.ordersHistoryDesc": "The customer's previous orders.",
    "live.imgOrdersHistory": "Customer's previous orders",

    "live.orderStatus": "Order Status",
    "live.orderStatusDesc":
      "Same statuses found in Order Actions — Out for Delivery, Delivered, Cancelled, etc. You control them from here. For example, if a restaurant needs to update the order to Ready, you can do it from Order Status here.",
    "live.pickupToDeliveryTitle":
      "Example: converting an order from pickup to delivery",
    "live.pickupToDeliveryDesc":
      "Suppose a customer placed a pickup order, then came to support saying they want it delivered — what do we do? Open Order Status and you'll see (Convert order to delivery). All you have to do:",
    "live.pickupStep1": "Select the customer's address.",
    "live.pickupStep2": "Press Send.",
    "live.pickupStep3": "Notify Logistics to assign a driver to the order.",
    "live.creditNoDelivery":
      "Note: if the order is Credit, it can't be converted to delivery because it's already been paid for.",
    "live.imgOrderStatus": "Order Status + pickup-to-delivery",

    "live.deliveryChat": "Delivery Chat",
    "live.deliveryChatDesc":
      "The chat between the driver and Logistics support — only available to them, not to you.",

    "live.addDeliveryNote": "Add Delivery Note",
    "live.addDeliveryNoteDesc":
      "If you want to tell the driver something important — e.g. the customer wants to change their number, or the customer asked for an add-on — use this option.",
    "live.imgAddDeliveryNote": "Add Delivery Note",

    "live.moneyFees": "Money & Fees",
    "live.moneyFeesDesc":
      "If you want to compensate a customer, you have two ways:",
    "live.moneyApprove": "Send money approve",
    "live.moneyApproveDesc":
      "If the compensation is credited to the application wallet.",
    "live.creditApprove": "Send credit approve",
    "live.creditApproveDesc":
      "If the compensation is credited to another wallet — InstaPay, e-wallet, or Visa.",
    "live.moneyNote1":
      "Review the data carefully and calculate the amount very precisely.",
    "live.moneyNote2": "Pay attention to who it's loaded on.",
    "live.moneyNote3":
      "If the order is cancelled and it's Credit, it's loaded on FAST, not the restaurant.",
    "live.moneySteps":
      "Choose the sending method first, then add the sending details.",
    "live.imgMoneyApprove": "Send money approve",
    "live.imgCreditApprove": "Send credit approve",

    "live.fastGoDesc":
      "FAST GO means we deliver it ourselves. If you see (Market place) on the receipt, the restaurant delivers it themselves.",
    "live.imgFastGo": "FAST GO vs Market place",

    "live.userInfo": "User Info",
    "live.userInfoDesc":
      "Customer info appears here — some items are repeated, so we'll only cover the most important ones.",
    "live.imgUserInfo": "User Info",

    "live.fastWallet": "Fast Wallet",
    "live.fastWalletDesc":
      "The customer's personal wallet — see the balance, how much was spent, and how much was added.",
    "live.imgFastWallet": "Fast Wallet",

    "live.editPhoneNumber": "Edit Phone Number",
    "live.editPhoneNumberDesc":
      "If a customer says they want to change their mobile number from the account itself, use this option.",
    "live.imgEditPhoneNumber": "Edit Phone Number",

    "live.updateChatType": "Update Chat Type",
    "live.updateChatTypeDesc":
      "Chat Type is the type of the chat that reached you and what you resolved it for — you select it based on the customer's inquiry. These are all the chat types we have.",
    "live.imgUpdateChatType": "Update Chat Type",

    "live.whatsapp": "WhatsApp",
    "live.whatsappDesc":
      "The WhatsApp of the restaurant this customer is asking about — we make it easy for you, and more updates are coming to cover all restaurants on the system.",
    "live.imgWhatsapp": "Restaurant's WhatsApp",

    "live.moreAction": "More Action",
    "live.moreActionDesc":
      "In this section you'll only use one option: Allow image upload.",
    "live.imgAllowImageUpload":
      "Allow image upload — lets the customer send an image in the chat",
  },
};
