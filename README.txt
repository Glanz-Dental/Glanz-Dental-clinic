GLANZ Dental Clinic — Complete GitHub Pages website
==================================================

طريقة الرفع على GitHub Pages
1) فك ضغط الملف ZIP في فولدر GLANZ_COMPLETE_WEBSITE.
2) ارفع index.html وREADME.txt وفولدر assets مباشرة إلى جذر الـRepository.
   لا ترفع فولدر GLANZ_COMPLETE_WEBSITE نفسه كفولدر إضافي داخل الـRepository.
3) من Settings > Pages اختار Deploy from a branch، ثم main و /(root)، وبعدها Save.
4) افتح رابط GitHub Pages بعد انتهاء النشر.

الصفحة لا تحتاج npm أو Build أو Backend. كل الخطوط والصور والأكواد محلية.

هيكل الملفات
index.html
README.txt
assets/css/style.css
assets/js/script.js
assets/images/ (WebP)
assets/fonts/ (خط عربي محلي وترخيصه)

ملاحظات التشغيل
- العربية هي اللغة الافتراضية؛ اختيار اللغة يحفظ على نفس الجهاز.
- أزرار الحجز داخل أقسام الدكاترة تختار اسم الدكتور تلقائيًا في الفورم.
- الفورم يتحقق من البيانات، ويمنع اختيار الجمعة والأيام الماضية أو الوقت خارج 2 ظهرًا–10 مساءً.
- عند الضغط على "ابعت طلب الحجز" تفتح رسالة WhatsApp جاهزة على رقم العيادة. المستخدم يرسلها بنفسه؛ الموعد غير مؤكد قبل رد العيادة.
- لا يتم تخزين بيانات الحجز في الموقع ولا يتم إرسالها قبل ضغط المستخدم زر الحجز.
- التقييمات والنصوص والـ5 نجوم معتمدة من المستخدم في هذه المحادثة. لا توجد إحصائيات مرضى أو تقييمات غير معتمدة.
- الحالات الخمس من النسخة السابقة GLANZ_DENTAL_CLINIC_FINAL_WEBSITE_DEC20.zip، معروضة في قسم النتائج فقط كما تم الاتفاق، دون نسبتها لطبيب معين. لم يتم التلاعب بنتيجة الأسنان؛ تم فقط تغيير المقاس والضغط. صورة العيادة المتاحة من نفس النسخة أعيد استخدامها بقص بصري مختلف في قسم التعريف بالعيادة.
- قبل نشر الموقع العام، تأكد من موافقات نشر صور الحالات، ومن فتح روابط السوشيال واتساب والاتجاهات على حسابك الفعلي.

مراجعة الجودة (21 ديسمبر 2026)
تم: مراجعة HTML، جميع الموارد المحلية والروابط الداخلية، النصوص ثنائية اللغة، ALT، حقول الفورم، عدد التخصصات والدكاترة والحالات والتقييمات والأسئلة، وفحص Syntax لملف JS.
تم: اختبار منطق JavaScript باستخدام بيئة اختبار محاكاة للـDOM: اللغة وحفظها، إظهار التقييمات، سؤال FAQ واحد، اختيار الطبيب، التحقق من رقم الهاتف والجمعة والساعات، وترميز رسالة WhatsApp دون إرسال رسالة فعلية.
تم: ضغط الصور إلى WebP، أكبر صورة حوالي 204 KiB، وتحميل مؤجل للصور أسفل أول شاشة.
تم إعداد CSS responsive للموبايل والتابلت والكمبيوتر، مع breakpoints ومراعاة RTL وLTR. لم يتسن إجراء اختبار مرئي فعلي على 360/390/430/768/1366/1440 أو Chrome/Safari بسبب تعذر تشغيل المتصفحات في بيئة العمل ورفض اتصال المعاينة المحلية. لم يتم اختبار فتح الروابط الخارجية فعليًا. يلزم إكمال الاختبارات المرئية وتأكيد الروابط بعد رفع الملف على GitHub Pages.
مراجع إجابات FAQ (للمراجعة التحريرية فقط):
https://www.nhs.uk/Live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/
https://www.nhs.uk/conditions/tooth-decay/
https://www.nhs.uk/conditions/gum-disease/
https://www.efp.org/for-patients/dental-implants/peri-implant-diseases

English deployment: Extract the ZIP, upload the files and assets/ folder to the repository root, then enable GitHub Pages from main / root in Settings > Pages. No build step or server dependency.
