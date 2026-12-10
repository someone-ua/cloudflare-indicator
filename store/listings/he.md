# Cloudflare Indicator

## Short description

מסמן את Cloudflare כמתווך בלתי מהימן באמצעות כותרות HTTP, כתובות IP, DNS ואישורים, כאשר הדפדפן תומך בכך.

## Description

Cloudflare התגלה — לפי מודל האיום שנבחר, המתווך נחשב לפרוץ.

התוסף פועל לפי מודל האיום שנבחר: Cloudflare נחשב למתווך פרוץ. מאחר ש-Cloudflare מסיים את חיבור ה-TLS של האתר, החיבור אינו מקצה לקצה בינך לבין המקור.

### תוצאות הבדיקות

- כותרות HTTP
- IP של החיבור הראשי
- DNS A/AAAA ו-NS
- אישור TLS

לא התגלו אינדיקטורים של Cloudflare: אף אחת מהבדיקות הזמינות לא הניבה התאמה.

יש להניח שהנתונים המועברים נגישים ל-Cloudflare. אם זה בלתי מתקבל על הדעת, אל תשתמש באתר.

זהו מודל האיום שנבחר, ולא אישור טכני ששרת מסוים נפרץ.

### אינדיקטורים שהתגלו

רשומות DNS A/AAAA ו-NS מתבקשות דרך Google DNS-over-HTTPS; התשובה עשויה להיות שונה מה-DNS של הדפדפן. כתובת ה-IP של החיבור הראשי מסופקת על ידי הדפדפן. תוצאה שלילית אינה מבטיחה ש-Cloudflare אינו קיים.

Firefox מציג את אישור חיבור ה-TLS בפועל. ב-Chromium, התמיכה ב-securityInfo תלויה במימוש הדפדפן; הבדיקות האחרות נמשכות גם אם הוא אינו זמין. מתבצעת התאמה רק לאזכורים מפורשים של Cloudflare ב-Subject/Issuer: רשות אישורים חיצונית אינה אומרת ש-Cloudflare אינו קיים.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
