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

    "city.title": "داش المدينة",
    "city.intro":
      "أول حاجة ادخل على المدينة اللي عايز تشوف بياناتها، وهتظهر لك داشبورد المدينة.",
    "city.orders": "Orders",
    "city.ordersDesc":
      "قسم الأوردرات يحتوي على كل الأوردرات الخاصة بالمدينة المختارة، وفيه 5 تابات.",
    "city.newOrder": "New Order",
    "city.newOrderDesc":
      "لما العميل يعمل أوردر جديد، بيظهر هنا في الأول. الأوردر لسه ما ظهرش عند المطعم.",
    "city.processing": "Processing",
    "city.processingDesc":
      "الأوردرات اللي لسه ما اتسلمتش للعميل. ممكن تكون بتتحضر، أو جاهزة عند المطعم، أو مع المندوب في الطريق للعميل.",
    "city.complete": "Complete",
    "city.completeDesc": "الأوردرات اللي اتسلمت للعميل بنجاح.",
    "city.cancelled": "Cancelled",
    "city.cancelledDesc":
      "كل الأوردرات الملغية، وبيظهر سبب الإلغاء بجانب كل أوردر.",
    "city.approved": "Approved",
    "city.approvedDesc":
      "الأوردرات المعتمدة. لمعرفة المزيد عن التعامل مع الإيصالات، راجع شرح OrdersChat.",
    "city.ordersChat": "OrdersChat",
    "city.ordersChatDesc":
      "هذا القسم مرتبط بشات اللوجيستيكس والدعم. لو واجهت مشكلة وتركت الأوردر، تقدر ترجع لشات اللوجيستيكس من الداشبورد.",
    "city.ordersChatActive": "Active",
    "city.ordersChatActiveDesc": "لو الرسالة اتبعتت قريب.",
    "city.ordersChatArchive": "Archive",
    "city.ordersChatArchiveDesc": "لو عدت كام دقيقة.",
    "city.whatsapp": "WhatsApp",
    "city.whatsappDesc": "قسم واتساب الخاص بجروبات المطاعم، للتواصل من خلالها.",
    "city.userSearch": "User Search",
    "city.userSearchDesc":
      "البحث عن العملاء برقم الموبايل أو الاسم، ويعرض السيستم بيانات العميل.",
    "city.restaurant": "Restaurant",
    "city.restaurantDesc":
      "قسم داشبورد المطاعم، وفيه All Rest لعرض كل مطاعم المدينة المختارة.",
    "city.allRest": "All Rest",
    "city.allRestDesc":
      "استخدم All Rest لعرض كل المطاعم التابعة للمدينة المختارة. لما تختار مطعم، تقدر تشوف بياناته.",
    "city.deliveryPrices": "Delivery Prices",
    "city.deliveryPricesDesc": "بيانات أسعار التوصيل للمطعم.",
    "city.menuEditing": "Menu Editing",
    "city.menuEditingDesc": "بيانات متعلقة بتعديل قائمة الطعام الخاصة بالمطعم.",
    "city.restState": "Rest State",
    "city.restStateDesc": "يعرض حالة المطعم الحالية في التطبيق.",
    "city.stateOpen": "Open",
    "city.stateClosed": "Closed",
    "city.stateBusy": "Busy",
    "city.finance": "Finance & Reports",
    "city.financeDesc": "يحتوي على الموافقات المرفوعة للعملاء.",
    "city.moneyApprove": "Money Approve",
    "city.moneyApproveDesc":
      "تعويضات أو مبالغ مرتجعة للعميل تُضاف لمحفظة التطبيق.",
    "city.moneyCredit": "Money Credit",
    "city.moneyCreditDesc":
      "تعويضات للعميل تُضاف لمحفظة خارجية أو خدمة دفع، مثل InstaPay أو Vodafone Cash.",
    "city.oldOrders": "البحث عن أوردرات قديمة",
    "city.restSearch": "البحث عن أوردرات مطعم معين",

    "city.hero":
      "اتعلم إزاي تستخدم داش المدينة: الأوردرات، الشات، البحث عن العملاء، المطاعم، والتقارير المالية.",
    "city.restSearchDesc": "لو محتاج تشوف أوردرات مطعم معين، اتبع الخطوات دي.",
    "city.restSearchStep1": "اضغط على All",
    "city.restSearchStep2": "هتظهر لك قائمة المطاعم",
    "city.restSearchStep3": "ابحث باسم المطعم",
    "city.restSearchStep4": "اختار المطعم",
    "city.restSearchStep5": "هتظهر لك أوردرات المطعم",
    "city.oldOrdersDesc":
      "خطوات البحث عن أوردر قديم من يوم تاني هتتضاف قريبًا مع الصور التوضيحية.",
    "city.userSearchPlaceholder": "رقم الموبايل أو اسم العميل",
    "city.userSearchBtn": "بحث",
    "city.userSearchNote": "النظام هيعرض بيانات العميل بعد البحث.",

    "support.title": "داش الدعم",
    "support.intro":
      "أول ما تدخل داش الدعم، ممكن تظهر لك بعض التعليقات أو التحديثات. لازم تعلمها كمقروءة قبل الدخول للداشبورد.",
    "support.new": "New",
    "support.newDesc":
      "تعليقات جديدة أضافها فريق الجودة على شاتاتك. تساعدك تفهم أخطاءك وتتجنبها.",
    "support.revised": "Revised",
    "support.revisedDesc":
      "التعليقات اللي كانت في New واتعلمت كمقروءة. تقدر ترجع لها أي وقت.",
    "support.updates": "Updates",
    "support.updatesDesc":
      "تحديثات السيستم. لازم تعلمها كمُشاهدة قبل الدخول للداشبورد عند الحاجة.",
    "support.schedule": "Schedule",
    "support.scheduleDesc":
      "بيانات الشيفتات والاستراحات وأيام الراحة وخاصية Shift Swap.",
    "support.markRead": "Mark as Read",
    "support.shiftSwap": "Shift Swap",
    "support.swapStep1": "اضغط على Shift Swap",
    "support.swapStep2": "هتفتح صفحة SWAP، اضغط New Swap",
    "support.swapStep3": "اختار اليوم اللي عايز تبدله",
    "support.swapStep4":
      "اختار الموظف من Swap With، هيظهر لك قائمة موظفي الشركة",
    "support.swapStep5": "اكتب سبب تبديل الشيفت",
    "support.swapStep6": "اضغط Send Request",
    "support.swapNotes":
      "بعد إرسال الطلب: كلم زميلك واتفقوا على التبديل، وأكمل التبديل فقط بعد موافقة الموظف الآخر، وبلغ Ms. Bousi فورًا بعد اعتماد التبديل.",
    "support.kpi":
      "بعد الخطوات السابقة، تقدر تدخل KPI Dashboard بالضغط على Continue.",
    "support.status": "حالة Offline / Live",
    "support.liveWarning":
      "أول ما تغير حالتك لـ Live، بتدخل بيئة الشات المباشر. تأكد إنك جاهز قبل التفعيل.",
    "support.livePlaceholder": "Understanding Your Live Chat Dashboard",
    "support.livePlaceholderDesc":
      "سيتم إضافة شرح مفصل للوحة الشات المباشر قريبًا.",

    "cases.title": "الحالات الخاصة بالعملاء",
    "cases.intro": "هذا القسم مخصص لشرح الحالات الخاصة وكيفية التعامل معها.",
    "cases.placeholderTitle": "الحالات قادمة قريبًا",
    "cases.placeholderDesc":
      "لم يتم توفير الحالات بعد. سيتم إضافتها هنا قريبًا.",

    "suggestions.title": "عندك فكرة أو اقتراح؟",
    "suggestions.intro": "شاركنا فكرتك أو اقتراحك لتحسين العمل.",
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

    // Not found
    "notfound.title": "الصفحة غير موجودة",
    "notfound.desc": "الصفحة التي تبحث عنها غير موجودة.",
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

    "city.title": "City Dashboard",
    "city.intro":
      "First, enter the city whose data you want to view. The city's dashboard will appear.",
    "city.orders": "Orders",
    "city.ordersDesc":
      "The Orders section contains all orders related to the selected city, with 5 tabs.",
    "city.newOrder": "New Order",
    "city.newOrderDesc":
      "When a customer places a new order, it initially appears here. The order has not appeared at the restaurant yet.",
    "city.processing": "Processing",
    "city.processingDesc":
      "Orders that have not yet been delivered to customers. They may be being prepared, ready at the restaurant, or with the driver on the way to the customer.",
    "city.complete": "Complete",
    "city.completeDesc":
      "Orders that have been successfully delivered to customers.",
    "city.cancelled": "Cancelled",
    "city.cancelledDesc":
      "All cancelled orders. The cancellation reason is displayed beside each order.",
    "city.approved": "Approved",
    "city.approvedDesc":
      "Approved orders. For more about handling receipts, see the OrdersChat explanation.",
    "city.ordersChat": "OrdersChat",
    "city.ordersChatDesc":
      "This section is related to Logistics and Support chat. If you encounter an issue and leave the order, you can return to the Logistics chat from the dashboard.",
    "city.ordersChatActive": "Active",
    "city.ordersChatActiveDesc": "If the message was sent recently.",
    "city.ordersChatArchive": "Archive",
    "city.ordersChatArchiveDesc": "If several minutes have passed.",
    "city.whatsapp": "WhatsApp",
    "city.whatsappDesc":
      "The WhatsApp section for restaurant groups, used for communication through them.",
    "city.userSearch": "User Search",
    "city.userSearchDesc":
      "Search for customers by phone number or name; the system displays the customer's information.",
    "city.restaurant": "Restaurant",
    "city.restaurantDesc":
      "The restaurant dashboards section, including All Rest to view all restaurants of the selected city.",
    "city.allRest": "All Rest",
    "city.allRestDesc":
      "Use All Rest to view all restaurants belonging to the selected city. When you select a restaurant, you can view its information.",
    "city.deliveryPrices": "Delivery Prices",
    "city.deliveryPricesDesc": "Restaurant delivery pricing information.",
    "city.menuEditing": "Menu Editing",
    "city.menuEditingDesc":
      "Information related to modifying restaurant menus.",
    "city.restState": "Rest State",
    "city.restStateDesc":
      "Displays the restaurant's current status in the application.",
    "city.stateOpen": "Open",
    "city.stateClosed": "Closed",
    "city.stateBusy": "Busy",
    "city.finance": "Finance & Reports",
    "city.financeDesc": "Contains approvals uploaded for customers.",
    "city.moneyApprove": "Money Approve",
    "city.moneyApproveDesc":
      "Customer compensation or refunds credited to the application wallet.",
    "city.moneyCredit": "Money Credit",
    "city.moneyCreditDesc":
      "Customer compensation credited to an external wallet or payment service, such as InstaPay or Vodafone Cash.",
    "city.oldOrders": "Searching for old orders",
    "city.restSearch": "Searching for orders from a specific restaurant",

    "city.hero":
      "Learn how to use the City Dashboard: orders, chat, user search, restaurants, and financial reports.",
    "city.restSearchDesc":
      "If you need to view a specific restaurant's orders, follow these steps.",
    "city.restSearchStep1": "Click All",
    "city.restSearchStep2": "The restaurants list will appear",
    "city.restSearchStep3": "Search by the restaurant name",
    "city.restSearchStep4": "Select the restaurant",
    "city.restSearchStep5": "Its orders will be displayed",
    "city.oldOrdersDesc":
      "Steps to search for an old order from a different day will be added soon with screenshots.",
    "city.userSearchPlaceholder": "Phone number or customer name",
    "city.userSearchBtn": "Search",
    "city.userSearchNote":
      "The system will display the customer's information after searching.",
    
    
    "support.title": "Support Dashboard",
    "support.intro":
      "When you first enter the Support Dashboard, some comments or updates may appear. You must mark them as read before accessing your dashboard.",
    "support.new": "New",
    "support.newDesc":
      "New comments added to your chats by the Quality Team. They help you understand your mistakes and avoid repeating them.",
    "support.revised": "Revised",
    "support.revisedDesc":
      "Comments that were previously in New and marked as read. You can revisit them at any time.",
    "support.updates": "Updates",
    "support.updatesDesc":
      "System updates. You must mark them as seen before accessing the dashboard when required.",
    "support.schedule": "Schedule",
    "support.scheduleDesc":
      "Shift schedules, breaks, days off, and the Shift Swap feature.",
    "support.markRead": "Mark as Read",
    "support.shiftSwap": "Shift Swap",
    "support.swapStep1": "Click Shift Swap",
    "support.swapStep2": "The SWAP page opens. Click New Swap",
    "support.swapStep3": "Select the day you want to exchange",
    "support.swapStep4":
      "Choose the employee from Swap With — a list of company employees will appear",
    "support.swapStep5": "Write the reason for the shift exchange",
    "support.swapStep6": "Click Send Request",
    "support.swapNotes":
      "After submitting the request: contact your colleague and agree on the shift exchange, complete the swap only after the other employee approves, and inform Ms. Bousi immediately after the swap is approved.",
    "support.kpi":
      "After the previous steps, you can access your KPI Dashboard by clicking Continue.",
    "support.status": "Offline / Live status",
    "support.liveWarning":
      "Once you switch your status to Live, you enter the live chat working environment. Make sure you are ready before activating it.",
    "support.livePlaceholder": "Understanding Your Live Chat Dashboard",
    "support.livePlaceholderDesc":
      "A detailed explanation of the live chat dashboard will be added soon.",

    "cases.title": "Special Customer Cases",
    "cases.intro":
      "This section explains special cases and how to handle them.",
    "cases.placeholderTitle": "Cases coming soon",
    "cases.placeholderDesc":
      "The cases have not been provided yet. They will be added here soon.",

    "suggestions.title": "Have an idea or suggestion?",
    "suggestions.intro": "Share your idea or suggestion to improve the work.",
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

    "notfound.title": "Page not found",
    "notfound.desc": "The page you are looking for does not exist.",
  },
};
