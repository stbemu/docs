---
title: שלט רחוק
sidebar_label: שלט רחוק
---

# שלט רחוק {/* #remote-control */}

פתחו מכשיר מחובר ובחרו **<bdi dir="ltr">Remote control</bdi>**. הפעולה מוצגת רק כאשר המכשיר תומך בקלט שלט רחוק מורשה. פקדים אלה מפעילים את <bdi dir="ltr">StbEmu</bdi> ואת הפורטל שלו; הם נפרדים משירות השלט הישן של <bdi dir="ltr">MAG</bdi> המתואר ב־[<bdi dir="ltr">Legacy remote</bdi>](../settings/common_settings.md#legacy-remote).

![שלט רחוק הניתן לגלילה עם מקשים צבעוניים ומקשי כיוון](/img/companion/remote-control.png)

הקישו על לחצן לפעולה הרגילה שלו. לחצו והחזיקו את הלחצן לפעולת לחיצה ארוכה או ללחיצות חוזרות, כאשר יש תמיכה בכך. שחררו את הלחצן כדי להפסיק. הלחצנים הזמינים והתנהגות ההחזקה תלויים במכשיר; לא כל מקש תומך בחזרה. גללו כדי להגיע לשאר הפקדים, לרבות מקשי ניגון, עוצמת קול, ערוצים ומספרים.

רק מחוות מקש אחת פעילה בכל רגע. יציאה מעמוד השלט או מהיישום, אובדן חיבור או אובדן הרשאה מבטלים קלט פעיל. קלט שלט אינו משודר מחדש לאחר חיבור מחדש: התחברו מחדש ולחצו שוב במכוון.

## קריאת המשוב {/* #read-the-feedback */}

משוב מקומי על לחיצה/החזקה מעיד ש־<bdi dir="ltr">Companion</bdi> זיהה את המחווה. **<bdi dir="ltr">Awaiting device confirmation</bdi>** מעיד שהתוצאה עדיין בהמתנה. **<bdi dir="ltr">Device accepted input</bdi>** מאשר ש־<bdi dir="ltr">StbEmu</bdi> קיבל את הקלט, אך אינו מעיד בהכרח שפעולת ערוץ או פורטל הושלמה.

עבור **<bdi dir="ltr">Input target unavailable</bdi>**, בדקו את החיבור. עבור **<bdi dir="ltr">Authorization expired. Pair again.</bdi>**, הציגו קוד חדש ב־<bdi dir="ltr">StbEmu</bdi> והזינו אותו ב־<bdi dir="ltr">Companion</bdi>. אם פעולה אינה נתמכת עוד, הפסיקו להשתמש בה ובדקו את הפקדים הזמינים. התחברו מחדש אם הקלט עדיין אינו זמין.

שנו את רטט השלט תחת **<bdi dir="ltr">Settings > Interface > Remote control haptic feedback</bdi>**. הוא נפרד מ־**<bdi dir="ltr">UI haptic feedback</bdi>**; המשוב החזותי נשאר זמין כאשר הרטט כבוי.
