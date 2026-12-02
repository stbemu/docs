---
title: חיבור מכשירים
sidebar_label: חיבור מכשירים
---

# חיבור מכשירים {/* #connecting-devices */}

## גילוי <bdi dir="ltr">StbEmu</bdi> {/* #discover-stbemu */}

1. חברו את הטלפון או הטאבלט ואת מכשיר <bdi dir="ltr">StbEmu</bdi> לאותה רשת מקומית נגישה.
2. ב־<bdi dir="ltr">StbEmu</bdi>, פתחו את **<bdi dir="ltr">Settings > Companion</bdi>** והפעילו את השירות. ראו [הגדרות <bdi dir="ltr">Companion</bdi> של <bdi dir="ltr">StbEmu</bdi>](../settings/companion.md).
3. פתחו את עמוד **<bdi dir="ltr">Devices</bdi>** ב־<bdi dir="ltr">Companion</bdi>. מכשירים מאומתים מופיעים ככרטיסים שמורים. פתחו את הכרטיס של התקנת <bdi dir="ltr">StbEmu</bdi> שברצונכם לנהל.

![עמוד המכשירים מחפש ברשת המקומית](/img/companion/devices-empty.png)

אם דבר אינו מופיע, ודאו שגישת <bdi dir="ltr">Companion</bdi> מופעלת ב־<bdi dir="ltr">StbEmu</bdi> ושאנדרואיד מאפשר גישה לרשת המקומית. בחרו **<bdi dir="ltr">Retry</bdi>**, או התחברו ידנית.

### הוספת כתובת ידנית {/* #add-an-address-manually */}

בחרו **<bdi dir="ltr">Add by IP address</bdi>**. הזינו את **<bdi dir="ltr">IPv4 or IPv6 address</bdi>** ואת היציאה המוצגות ב־<bdi dir="ltr">StbEmu</bdi>, ואז בחרו **<bdi dir="ltr">Connect</bdi>**. יציאה ריקה משתמשת ב־**<bdi dir="ltr">10000</bdi>**. הזינו כתובת <bdi dir="ltr">IP</bdi>, לא כתובת אתר או שם מארח. הזנה ידנית אינה עוקפת אימות או צימוד. מכשירים עם צימוד שמור תקף יכולים להתחבר מחדש ללא הזנת קוד חדש.

![מכשיר שמור ממתין לצימוד](/img/companion/devices-saved.png)

## צימוד מכשיר {/* #pair-a-device */}

1. ב־**<bdi dir="ltr">Settings > Companion</bdi>** של <bdi dir="ltr">StbEmu</bdi>, התחילו צימוד כדי להציג קוד.
2. בעמוד הפעולות של המכשיר ב־<bdi dir="ltr">Companion</bdi>, הזינו את הקוד ב־**<bdi dir="ltr">Eight-digit pairing code</bdi>**.
3. בחרו **<bdi dir="ltr">Pair device</bdi>** והמתינו ל־**<bdi dir="ltr">Connected</bdi>**.

![הזנת קוד צימוד](/img/companion/pairing.png)

אם תוקף הקוד פג, הציגו קוד חדש ב־<bdi dir="ltr">StbEmu</bdi>. אם קצב הניסיונות מוגבל, המתינו לפני ניסיון נוסף. הצימוד נשמר לחיבורים עתידיים כל עוד <bdi dir="ltr">StbEmu</bdi> ממשיך לאשר אותו. שלילת הגישה ב־<bdi dir="ltr">StbEmu</bdi> מונעת גם שימוש בהרשאה השמורה.

## חיבור מחדש, שינוי שם או הסרה {/* #reconnect-rename-or-remove */}

**<bdi dir="ltr">Disconnect</bdi>** סוגר את החיבור ומשאיר את המכשיר השמור. כדי להתחבר מחדש, פתחו את הכרטיס שלו ובחרו **<bdi dir="ltr">Connect</bdi>**. שינוי ברשת עשוי לקטוע חיבורים; התחברו מחדש לאחר חזרת הקישוריות המקומית.

השתמשו בלחצן העיפרון (**<bdi dir="ltr">Rename device</bdi>**) כדי להגדיר שם מקומי. **<bdi dir="ltr">Use app name</bdi>** משחזר את השם שעליו מדווח <bdi dir="ltr">StbEmu</bdi>. שינוי השם כאן אינו משנה את השם ב־<bdi dir="ltr">StbEmu</bdi> עצמו.

לחצן האשפה (**<bdi dir="ltr">Remove device</bdi>**) מבקש אישור. הוא מסיר את החיבור ואת הצימוד השמורים מהטלפון הזה, משאיר את קובצי הגיבוי ואינו משנה דבר ב־<bdi dir="ltr">StbEmu</bdi>. המכשיר שהוסר לא יופיע שוב אוטומטית באמצעות גילוי. כדי להוסיף אותו שוב, השתמשו ב־**<bdi dir="ltr">Add by IP address</bdi>** וצמדו מחדש.
