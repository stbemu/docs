---
id: faq
title: שאלות נפוצות
sidebar_label: שאלות נפוצות
---

import FAQ from '@site/src/components/FAQ';

# שאלות נפוצות {/* #faq */}

<FAQ id="google-play-pay-again" question="שילמתי על StbEmu Pro ב־Google Play, אך איני מצליח להוריד אותו. Google Play מבקש לשלם שוב">
זו בעיה מוכרת ב־<bdi dir="ltr">Google Play</bdi>. המתינו עד 24 שעות כדי ש־<bdi dir="ltr">Google Play</bdi> יעבד את התשלום ויעדכן את הנתונים במכשירים שלכם.
אפשר גם לפתוח דפדפן במחשב או במכשיר נייד, לעבור אל [<bdi dir="ltr">Google Play</bdi>](https://play.google.com/store), למצוא את <bdi dir="ltr">StbEmu Pro</bdi> ([קישור ישיר](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro)) ולהתקין אותו במכשירים מרחוק.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="היישום מאפס את עוצמת הקול בעת החלפת ערוצים">
זו בעיה מוכרת בחלק ממכשירי <bdi dir="ltr">Sony</bdi>, <bdi dir="ltr">Philips</bdi> ו־<bdi dir="ltr">Xiaomi</bdi>. היא עשויה להופיע גם במכשירים אחרים.

כדי לפתור אותה, הגדירו את היישום לשימוש בעוצמת הקול של המערכת (הכללית): עברו אל [<bdi dir="ltr">Settings</bdi>](settings/index.md) > [<bdi dir="ltr">Common settings</bdi>](settings/common_settings.md) והפעילו את ***<bdi dir="ltr">Always use system volume level</bdi>***.
טענו מחדש את הפורטל הפעיל מתפריט היישום כדי להחיל את השינויים.
</FAQ>

<FAQ id="customize-portal-ui" question="כיצד אפשר להתאים אישית את ממשק הפורטל? הצבעים או הסמלים אינם מוצאים חן בעיניי">
הפורטלים מתארחים בשרתים של ספק ה־<bdi dir="ltr">IPTV</bdi> שלכם. אפשר להתאים את הממשק רק אם הספק מציע אפשרות כזו.
רוב הפורטלים אינם תומכים בהתאמה אישית של הממשק, ולכן רק ספק ה־<bdi dir="ltr">IPTV</bdi> יכול לשנות את המראה שלהם.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="ערוצים נעלמים מהמועדפים כשאני טוען מחדש את הפורטל, או שאיני מצליח לשנות את הסדר שלהם">
כל רשימות הערוצים, לרבות המועדפים, שמורות בשרתי ספק ה־<bdi dir="ltr">IPTV</bdi> שלכם. אם היישום אינו טוען את המועדפים או טוען אותם בסדר שגוי, הפורטל לא הוגדר כראוי בידי ספק ה־<bdi dir="ltr">IPTV</bdi>.
רק הספק יכול לפתור את הבעיה.
</FAQ>

<FAQ id="channels-buffer" question="הערוצים נעצרים לעיתים קרובות לטעינת נתונים במהלך הניגון">
טעינת נתונים תכופה בדרך כלל מעידה על כך שחיבור הרשת שלכם או של ספק ה־<bdi dir="ltr">IPTV</bdi> אינו אמין או מהיר מספיק להזרמת וידאו למכשיר. אם אתם בטוחים שהחיבור שלכם פועל כראוי, דווחו על הבעיה לספק ה־<bdi dir="ltr">IPTV</bdi>.
</FAQ>

<FAQ id="m3u-support" question="האם היישום תומך ברשימות השמעה מסוג M3U?">
<bdi dir="ltr">StbEmu</bdi> אינו תומך ב־<bdi dir="ltr">M3U</bdi> או ברשימות השמעה אחרות. הוא תומך רק בפורטלים המיועדים לממירי <bdi dir="ltr">MAG</bdi>.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="איני מצליח ליצור או לשחזר גיבוי ביישום">
תכונה זו פועלת כראוי כעת רק ב־<bdi dir="ltr">Android 10</bdi> ובגרסאות קודמות. החל מ־<bdi dir="ltr">Android 11</bdi>, יישומים יכולים כברירת מחדל לקרוא ולכתוב קבצים רק בתיקיות שלהם. יישומים יכולים לבקש הרשאה לגשת לתיקיות אחרות, אך הדבר אינו פועל בחלק ממכשירי <bdi dir="ltr">Android TV</bdi> והממירים (<bdi dir="ltr">STB</bdi>). הבעיות שבבסיס מגבלות אלה לא יתוקנו:
[1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

אם המכשיר שלכם מושפע, לא תוכלו ליצור או לשחזר בו גיבויים.
</FAQ>
