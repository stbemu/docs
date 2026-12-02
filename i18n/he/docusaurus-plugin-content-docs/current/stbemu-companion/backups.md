---
title: גיבויים ושחזור
sidebar_label: גיבויים ושחזור
---

# גיבויים ושחזור {/* #backups-and-restore */}

ספריית **<bdi dir="ltr">Backups</bdi>** של <bdi dir="ltr">Companion</bdi> שומרת גיבויי <bdi dir="ltr">JSON</bdi> של <bdi dir="ltr">StbEmu</bdi> שהושלמו באופן פרטי בטלפון או בטאבלט שלכם. קבצים שנשמרו נשארים זמינים ללא חיבור לרשת. ספרייה זו נפרדת מ[גיבוי המערכת של אנדרואיד](system-backup.md), המגן על המצב של <bdi dir="ltr">Companion</bdi> עצמו.

![ספריית גיבויים ויצירת גיבוי למכשיר](/img/companion/backup-library.png)

## שמירה וניהול של קבצים {/* #save-and-manage-files */}

- **<bdi dir="ltr">Create backup</bdi>:** פתחו את הפעולה **<bdi dir="ltr">Create backup</bdi>** של מכשיר מצומד ומחובר, הזינו **<bdi dir="ltr">Backup name</bdi>** ובחרו **<bdi dir="ltr">Create backup</bdi>**. המתינו ל־**<bdi dir="ltr">Backup saved</bdi>**.
- **<bdi dir="ltr">Import backup</bdi>:** פתחו את **<bdi dir="ltr">Backups</bdi>** מתפריט היישום, בחרו **<bdi dir="ltr">Import backup</bdi>** ובחרו קובץ <bdi dir="ltr">JSON</bdi> של <bdi dir="ltr">StbEmu</bdi>. אין צורך במכשיר <bdi dir="ltr">StbEmu</bdi> מחובר לייבוא, ייצוא או שיתוף מקומיים.
- **<bdi dir="ltr">Export JSON</bdi>:** בחרו פעולה זו ברשומת הגיבוי בספרייה, ואז בחרו יעד חיצוני.
- **<bdi dir="ltr">Share JSON</bdi>:** בחרו פעולה זו ברשומת הגיבוי בספרייה כדי לפתוח את חלונית השיתוף של אנדרואיד. פתיחתה אינה מאשרת מסירה ליישום שנבחר.
- **<bdi dir="ltr">Delete local backup</bdi>:** אשרו את מחיקת העותק המקומי הזה. מכשיר המקור עם <bdi dir="ltr">StbEmu</bdi> אינו משתנה.

מגבלת ה־<bdi dir="ltr">JSON</bdi> היא **<bdi dir="ltr">16 MiB</bdi> (16,777,216 בתים)**. קבצים מיובאים עוברים אימות ושומרים על הבתים המקוריים שלהם. קובץ מיובא מסומן **<bdi dir="ltr">Source device unknown</bdi>**; בדיקת תקינות אינה קובעת מי יצר אותו. ייצוא חיצוני שנכשל עשוי להשאיר קובץ יעד לא שלם, בעוד הגיבויים המקומיים הקיימים נשמרים.

:::note
קובצי גיבוי עשויים להכיל סיסמאות, נתוני פורטל ומזהי מכשיר. ייצוא ושיתוף שומרים על ערכים אלה; בחרו את היעד או הנמען בהתאם.
:::

## שחזור גיבוי {/* #restore-a-backup */}

1. בחרו **<bdi dir="ltr">Restore backup</bdi>** ברשומת ספרייה או בעמוד הפעולות של מכשיר.
2. בחרו **<bdi dir="ltr">Destination device</bdi>**, **<bdi dir="ltr">Backup to restore</bdi>** ומצב **<bdi dir="ltr">Restore mode</bdi>** נתמך.
3. בחרו **<bdi dir="ltr">Review restore</bdi>**. בדקו פרופילים שנוספו, נדרסו והוסרו; **<bdi dir="ltr">Changed settings</bdi>**; מיפויי שלט; מטא־נתונים מקומיים שהוחרגו; ושדות לא תואמים או נעולים.
4. סמנו את תיבת האישור, ואז בחרו **<bdi dir="ltr">Apply restore</bdi>**.

![מסך שחזור המציג את התנהגות Merge](/img/companion/restore.png)

**<bdi dir="ltr">Merge</bdi>** דורס פרופילים עם מזהי <bdi dir="ltr">UUID</bdi> תואמים, מוסיף פרופילים חדשים ומשאיר פרופילים הקיימים רק ביעד. **<bdi dir="ltr">Replace all</bdi>** מסיר גם פרופילים ביעד שאינם נמצאים בגיבוי. ההתאמה נעשית לפי מזהים ולא לפי שמות פרופילים. שני המצבים משחזרים הגדרות יישום הניתנות להעברה ומיפויי שלט. מטא־נתונים מקומיים ליעד, כגון מזהי שורות מקומיים, גרסת היישום ותיקיית העדכונים, מוחרגים.

:::warning
בדקו כל דריסה והסרה לפני ההחלה. <bdi dir="ltr">Replace all</bdi> מחליף את אוסף הפרופילים; הוא אינו דרך להוסיף רק פרופילים נבחרים. להעתקה סלקטיבית, השתמשו ב[העברת פרופילים](transferring-profiles.md).
:::

## תוצאות והחלת הגדרות שנשמרו {/* #results-and-applying-saved-settings */}

תצוגה מקדימה שתוקפה פג דורשת **<bdi dir="ltr">Start a new attempt</bdi>** ובדיקה חדשה. אם התוצאה אינה ודאית, בדקו [תוצאות פעולות](profiles.md#operation-results) לפני שחזור חוזר. מנגנון ההתאוששות יכול לבדוק את היעד גם אם הגיבוי המקורי אינו זמין עוד.

הגדרות שנשמרו והשפעות בזמן ריצה הן דברים נפרדים. אם השתנו, הגדרות השלט הווירטואלי נכנסות לתוקף בהשהיה/חידוש הרגילים הבאים של <bdi dir="ltr">StbEmu</bdi>, גודל המטמון דורש הפעלה מחדש של תהליך <bdi dir="ltr">StbEmu</bdi>, ושינוי שפה עשוי ליצור מחדש את הפעילות שלו. דגל התאימות של <bdi dir="ltr">UPnP</bdi> אינו מפעיל או משבית את סביבת <bdi dir="ltr">UPnP</bdi> הנוכחית, גם לאחר הפעלה מחדש. **<bdi dir="ltr">Check result</bdi>** אינו מנסה להחיל שוב עדכונים אלה בזמן ריצה.
