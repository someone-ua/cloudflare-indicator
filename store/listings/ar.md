# Cloudflare Indicator

## Short description

يضع علامة على Cloudflare كوسيط غير موثوق به يستخدم رؤوس HTTP وعناوين IP وDNS والشهادات عند دعمها.

## Description

تم اكتشاف Cloudflare — في ظل نموذج التهديد المحدد، يعتبر الوسيط مخترقًا.

يستخدم هذا الملحق نموذج التهديد المحدد: يتم التعامل مع Cloudflare كوسيط مخترق. نظرًا لأن Cloudflare ينهي TLS للموقع، فإن الاتصال لا يكون شاملاً بينك وبين المصدر.

### التحقق من النتائج

- رؤوس HTTP
- IP الاتصال الرئيسي
- DNS A/AAAA وNS
- شهادة TLS

لم يتم اكتشاف مؤشرات Cloudflare: لم تنتج أي من عمليات التحقق المتاحة أي تطابق.

افترض أن البيانات المرسلة يمكن الوصول إليها بواسطة Cloudflare. إذا كان هذا غير مقبول، فلا تستخدم الموقع.

هذا نموذج تهديد مختار، وليس تأكيدًا فنيًا على تعرض خادم معين للاختراق.

### المؤشرات المكتشفة

يتم طلب سجلات DNS A/AAAA وNS من خلال Google DNS-over-HTTPS؛ قد تختلف الإجابة عن DNS الخاص بالمتصفح. يتم توفير عنوان IP الرئيسي للاتصال بواسطة المتصفح. النتيجة السلبية لا تضمن غياب Cloudflare.

يعرض Firefox شهادة اتصال TLS الفعلي. في Chromium، يعتمد دعم SecurityInfo على تنفيذ المتصفح؛ وتستمر عمليات التحقق الأخرى في حالة عدم توفرها. تتم مطابقة الإشارات الصريحة فقط لـ Cloudflare في الموضوع/جهة الإصدار: لا يعني مرجع مصدق من جهة خارجية أن Cloudflare غائب.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
