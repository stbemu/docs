---
id: profiles
title: פרופילים
sidebar_label: פרופילים
---

# פרופילי <bdi dir="ltr">STB</bdi> {/* #stb-profiles */}

**פרופיל <bdi dir="ltr">STB</bdi>** הוא אוסף אפשרויות להדמיית ממיר ביישום. היישום יוצר פרופיל אחד בהפעלה הראשונה.
אפשר לערוך אותו או להוסיף פרופילים כדי לטעון פורטלים שונים באותו מכשיר.
פתחו את **<bdi dir="ltr">Settings > Profiles</bdi>** ובחרו **<bdi dir="ltr">Add profile</bdi>**, או בחרו פרופיל קיים לעריכה.
עמוד הסקירה מקבץ אפשרויות תחת **<bdi dir="ltr">Connection</bdi>**, **<bdi dir="ltr">Playback & device</bdi>** ו־**<bdi dir="ltr">Manage profile</bdi>**.
הפעולות הזמינות תלויות במהדורת היישום ובהגבלות הפרופיל. אי אפשר למחוק את הפרופיל הפעיל; עברו לפרופיל אחר לפני מחיקתו. המחיקה דורשת אישור.

עריכות טקסט ובחירות דורשות אישור; מתגים נשמרים מיד. ראו [שמירת שינויים](/settings#saving-changes) למידע על שגיאות אימות קלט, עריכות סותרות ושינויים שנשמרו ודורשים רענון בזמן הריצה.

<bdi dir="ltr">StbEmu</bdi> אינו מספק, מארח או ממפתח מדיה או רשימות השמעה של <bdi dir="ltr">IPTV</bdi>.
למשתמשים חייבת להיות זכות חוקית לגשת לתוכן באמצעות האמולטור.

- [<bdi dir="ltr">Profile name</bdi>](#profile-name)
- [<bdi dir="ltr">Portal settings</bdi>](#portal-settings)
    - [<bdi dir="ltr">Portal URL</bdi>](#portal-url)
    - [<bdi dir="ltr">Portal language</bdi>](#portal-language)
    - [<bdi dir="ltr">HTTP Proxy settings</bdi>](#http-proxy-settings)
        - [<bdi dir="ltr">Use HTTP proxy</bdi>](#use-http-proxy)
        - [<bdi dir="ltr">Proxy host name</bdi>](#proxy-host-name)
        - [<bdi dir="ltr">Proxy port</bdi>](#proxy-port)
    - [<bdi dir="ltr">Portal is internal</bdi>](#portal-is-internal)
    - [<bdi dir="ltr">Internal portal URL</bdi>](#internal-portal-url)
- [<bdi dir="ltr">STB configuration</bdi>](#stb-configuration)
    - [<bdi dir="ltr">STB Model</bdi>](#stb-model)
    - [<bdi dir="ltr">Firmware</bdi>](#firmware)
    - [<bdi dir="ltr">Firmware settings</bdi>](#firmware-settings)
    - [<bdi dir="ltr">User Agent</bdi>](#user-agent)
    - [<bdi dir="ltr">Screen resolution</bdi>](#screen-resolution)
    - [<bdi dir="ltr">MAC address</bdi>](#mac-address)
    - [<bdi dir="ltr">Serial number</bdi>](#serial-number)
    - [<bdi dir="ltr">Device ID</bdi>](#device-id)
        - [<bdi dir="ltr">Use MAC-based device ID</bdi>](#use-mac-based-device-id)
        - [<bdi dir="ltr">Send Device ID</bdi>](#send-device-id)
        - [<bdi dir="ltr">Device ID random seed</bdi>](#device-id-random-seed)
        - [<bdi dir="ltr">Device ID</bdi>](#device-id-value)
        - [<bdi dir="ltr">Custom device ID 2 and signature</bdi>](#custom-device-id-2-and-signature)
        - [<bdi dir="ltr">Device ID 2</bdi>](#device-id-2)
        - [<bdi dir="ltr">Signature</bdi>](#signature)
        - [<bdi dir="ltr">Reset device ID to default value</bdi>](#reset-device-id-to-default-value)
    - [<bdi dir="ltr">Hardware settings</bdi>](#hardware-settings)
        - [<bdi dir="ltr">Vendor</bdi>](#vendor)
        - [<bdi dir="ltr">Hardware version</bdi>](#hardware-version)
- [<bdi dir="ltr">Media player settings</bdi>](#media-player-settings)
    - [<bdi dir="ltr">Media player</bdi>](#media-player)
    - [<bdi dir="ltr">UDPXY settings</bdi>](#udpxy-settings)
        - [<bdi dir="ltr">Enable UDPXY support</bdi>](#enable-udxpy-support)
        - [<bdi dir="ltr">UDPXY server URL</bdi>](#udpxy-server-url)
        - [<bdi dir="ltr">Overwrite stream protocol</bdi>](#overwrite-stream-protocol)
- [<bdi dir="ltr">Advanced settings</bdi>](#advanced-settings)



### <bdi dir="ltr">Profile name</bdi> {/* #profile-name */}
שם הפרופיל. אפשר להזין כל מחרוזת שאינה ריקה.

### <bdi dir="ltr">Portal settings</bdi> {/* #portal-settings */}
אפשרויות ייחודיות לפורטל.
##### <bdi dir="ltr">Portal URL</bdi> {/* #portal-url */}
הזינו כתובת מוחלטת מסוג **<bdi dir="ltr">http://</bdi>** או **<bdi dir="ltr">https://</bdi>**. יש תמיכה במארחים ברשת מקומית, ב־<bdi dir="ltr">localhost</bdi>, בכתובות <bdi dir="ltr">IPv6</bdi> ובשמות מתחם בין־לאומיים. כתובות רשת אינן יכולות להכיל תווי רווח.
לפורטל פנימי מתקבלים גם נתיב מוחלט במערכת הקבצים או כתובת מוחלטת נתמכת מסוג **<bdi dir="ltr">file://</bdi>**. העורך החדש אינו מקבל כתובות <bdi dir="ltr">FTP</bdi>.

##### <bdi dir="ltr">Portal language</bdi> {/* #portal-language */}
שפת ברירת המחדל של הפורטל, המוגדרת באמצעות קוד שפה בן שתי אותיות לפי [<bdi dir="ltr">ISO 639-1</bdi>](https://en.wikipedia.org/wiki/ISO_639-1).

#### <bdi dir="ltr">HTTP Proxy settings</bdi> {/* #http-proxy-settings */}
הגדרות שרת מתווך מסוג <bdi dir="ltr">HTTP</bdi>.

##### <bdi dir="ltr">Use HTTP proxy</bdi> {/* #use-http-proxy */}
הפעילו אם ברצונכם להשתמש בשרת מתווך מסוג <bdi dir="ltr">HTTP</bdi>.

##### <bdi dir="ltr">Proxy host name</bdi> {/* #proxy-host-name */}
שם המארח של השרת המתווך נפרד מהיציאה שלו; המארח המוגדר כברירת מחדל הוא <bdi dir="ltr">127.0.0.1</bdi>.
##### <bdi dir="ltr">Proxy port</bdi> {/* #proxy-port */}
ברירת מחדל: <bdi dir="ltr">3128</bdi>. עורכי המארח והיציאה זמינים רק כאשר **<bdi dir="ltr">Use HTTP proxy</bdi>** מופעל.

##### <bdi dir="ltr">Portal is internal</bdi> {/* #portal-is-internal */}
הפעילו אפשרות זו לשימוש בפורטל פנימי למכשירי <bdi dir="ltr">MAG</bdi>. כתובת פורטל מקומית מפעילה אותה אוטומטית והופכת את המתג ללא זמין. מעבר לכתובת רשת מבטל את הגדרת הפורטל הפנימי האוטומטית.

##### <bdi dir="ltr">Internal portal URL</bdi> {/* #internal-portal-url */}
השתמשו בשדה **<bdi dir="ltr">Portal URL</bdi>** לנתיב המקומי או לכתובת הקובץ; אין עורך נפרד לכתובת פנימית.

להתקנת פורטל, פתחו את **<bdi dir="ltr">Settings > Profiles</bdi>**, בחרו את הפרופיל שלכם ופתחו את **<bdi dir="ltr">Portal settings</bdi>**. השתמשו בפעולת ההתקנה ובחרו את הארכיון שלו. המתינו לחילוץ, ואז אשרו את הכתובת המקומית המוצעת. התקנת הקבצים ואישור הכתובת הם שלבים נפרדים.
השתמשו בפעולת ההסרה ב־**<bdi dir="ltr">Portal settings</bdi>** כדי להסיר פורטל פנימי מותקן.

### <bdi dir="ltr">STB configuration</bdi> {/* #stb-configuration */}
הגדרות ההדמיה העיקריות.

#### <bdi dir="ltr">STB Model</bdi> {/* #stb-model */}
דגם הממיר להדמיה.

#### <bdi dir="ltr">Firmware</bdi> {/* #firmware */}
הקושחה להדמיה; לא מותקנת קושחה בפועל. פורטלים מסוימים דורשים קושחה מסוימת.
במקרה כזה, בחרו בה מהרשימה אם היא זמינה.
רוב דגמי הממירים הנתמכים מציעים רק קושחת **<bdi dir="ltr">Generic</bdi>**, שבדרך כלל מייצגת את הגרסה העדכנית ביותר.

אפשרויות הקושחה הזמינות:
* <bdi dir="ltr">Generic</bdi>: בדרך כלל הקושחה העדכנית ביותר הזמינה.
* <bdi dir="ltr">Custom</bdi> (רק <bdi dir="ltr">MAG 250</bdi>): קושחה הניתנת להתאמה. השתמשו בה אם עליכם לשנות הגדרות קושחה מסוימות.

לרוב המשתמשים מומלץ להשתמש בקושחת **<bdi dir="ltr">Generic</bdi>** (נבחרת כברירת מחדל).

#### <bdi dir="ltr">Firmware settings</bdi> {/* #firmware-settings */}
אפשרות זו זמינה רק עם קושחת **<bdi dir="ltr">Custom</bdi>** (נתמכת כעת רק ב־<bdi dir="ltr">MAG 250</bdi>).
הגדירו את גרסאות מנוע הניגון, <bdi dir="ltr">JavaScript API</bdi> ו־<bdi dir="ltr">STB API</bdi>, וכן את גרסת תמונת הקושחה, התיאור והתאריך.
הפעילו שימוש ב־<bdi dir="ltr">User Agent</bdi> מותאם לפני עריכת המחרוזת המותאמת.

#### <bdi dir="ltr">User Agent</bdi> {/* #user-agent */}
מחרוזת <bdi dir="ltr">User Agent</bdi> של דפדפן האינטרנט ביישום.

#### <bdi dir="ltr">Screen resolution</bdi> {/* #screen-resolution */}
רזולוציית המסך להדמיה; היא אינה משנה את הרזולוציה של הצג בפועל.
בחרו רזולוציה שהפורטל תומך בה, בדרך כלל **<bdi dir="ltr">1280x720</bdi>**.

#### <bdi dir="ltr">MAC address</bdi> {/* #mac-address */}
כתובת ה־<bdi dir="ltr">MAC</bdi> של המכשיר המדומה. אפשר להשתמש בכתובת ה־<bdi dir="ltr">MAC</bdi> של מכשיר <bdi dir="ltr">MAG 250</bdi> אמיתי שבבעלותכם,
או ב־12 ספרות הקסדצימליות אקראיות (<bdi dir="ltr">0–9, A–F</bdi>), המקובצות בזוגות המופרדים בנקודתיים. [^wrong_mac]

רוב הפורטלים דורשים שכתובת ה־<bdi dir="ltr">MAC</bdi> תתחיל ב־<bdi dir="ltr">00:1A:79</bdi>.

[^wrong_mac]: בחלק מהמכשירים עם חיבור <bdi dir="ltr">Wi-Fi</bdi> בלבד, כתובת ה־<bdi dir="ltr">MAC</bdi> שנוצרת עשויה להיות **<bdi dir="ltr">00:1A:79:00:00:00</bdi>**.
    פירוש הדבר שהיישום לא הצליח לזהות אותה כראוי בשל מגבלות אנדרואיד.
    החליפו את החלק **<bdi dir="ltr">00:00:00</bdi>** בספרות הקסדצימליות אקראיות, תוך שמירת הנקודתיים בין הזוגות.

#### <bdi dir="ltr">Serial number</bdi> {/* #serial-number */}
המספר הסידורי של המכשיר המדומה. רוב הפורטלים אינם בודקים אותו, ולכן כל מחרוזת טקסט בדרך כלל תתאים.

#### <bdi dir="ltr">Device ID</bdi> {/* #device-id */}
הגדרות מזהה המכשיר.

##### <bdi dir="ltr">Use MAC-based device ID</bdi> {/* #use-mac-based-device-id */}
יצירת מזהה המכשיר מתוך כתובת ה־<bdi dir="ltr">MAC</bdi> של המכשיר. לחצו על **<bdi dir="ltr">Reset device ID</bdi>** לאחר הפעלה או כיבוי של אפשרות זו כדי ליצור מחדש את המזהה.

##### <bdi dir="ltr">Send Device ID</bdi> {/* #send-device-id */}
שליחת מזהה המכשיר כאשר פורטל מבקש אותו. אם האפשרות כבויה, היישום שולח מחרוזת ריקה.

##### <bdi dir="ltr">Device ID random seed</bdi> {/* #device-id-random-seed */}
הערך ההתחלתי המשמש ליצירת מזהה המכשיר. השתמשו באותו ערך בכל המכשירים המשתמשים באותה כתובת פורטל ובאותה כתובת <bdi dir="ltr">MAC</bdi>.
אישור של ערך התחלתי שהשתנה יוצר את המזהים מחדש אוטומטית.
אל תלחצו על <bdi dir="ltr">Reset</bdi> אם ברצונכם לשמור על הערך ההתחלתי: האיפוס מנקה אותו.

##### <bdi dir="ltr">Device ID value</bdi> {/* #device-id-value */}
מזהה המכשיר. השתמשו בערך שנוצר או הזינו ערך משלכם.

##### <bdi dir="ltr">Custom device ID 2 and signature</bdi> {/* #custom-device-id-2-and-signature */}
הפעילו אפשרות זו כדי לערוך את <bdi dir="ltr">Device ID 2</bdi> ואת החתימה.

##### <bdi dir="ltr">Device ID 2</bdi> {/* #device-id-2 */}
##### <bdi dir="ltr">Signature</bdi> {/* #signature */}
##### <bdi dir="ltr">Reset device ID to default value</bdi> {/* #reset-device-id-to-default-value */}
לאחר אישור, הערך ההתחלתי מתנקה ו־**<bdi dir="ltr">Device ID</bdi>**, **<bdi dir="ltr">Device ID 2</bdi>** והחתימה נוצרים מחדש מערכי הפרופיל הנוכחיים. הגדרות הפרופיל האחרות נשמרות.

עריכה ידנית של **<bdi dir="ltr">Device ID</bdi>** זמינה רק כאשר **<bdi dir="ltr">Send Device ID</bdi>** מופעל ומזהים המבוססים על <bdi dir="ltr">MAC</bdi> כבויים.
עריכת **<bdi dir="ltr">Device ID 2</bdi>** ו־**<bdi dir="ltr">Signature</bdi>** דורשת גם **<bdi dir="ltr">Custom device ID 2 and signature</bdi>**.
אפשר לקרוא ערכים הנגזרים אוטומטית גם כאשר עריכה אינה זמינה.

#### <bdi dir="ltr">Hardware settings</bdi> {/* #hardware-settings */}
##### <bdi dir="ltr">Vendor</bdi> {/* #vendor */}
##### <bdi dir="ltr">Hardware version</bdi> {/* #hardware-version */}

אפשרויות המכשיר כוללות גם תאימות ל־<bdi dir="ltr">Ministra</bdi> והפניה מחדש של הדפדפן. שנו אותן רק לפי דרישות הפורטל.

### <bdi dir="ltr">Media player settings</bdi> {/* #media-player-settings */}

הגדרות נגן המדיה של פרופיל זה.
#### <bdi dir="ltr">Media player</bdi> {/* #media-player */}
בחרו את נגן המדיה שיוגדר כברירת מחדל לפרופיל זה.

הרשימה כוללת בחירה אוטומטית, <bdi dir="ltr">Exo</bdi>, הנגן הפנימי של אנדרואיד ונגן חיצוני, וכן נגנים נוספים הזמינים בבנייה שלכם. בחרו מתוך האפשרויות המוצגות ביישום.
תמיכת הנגן הפנימי ברכיבי <bdi dir="ltr">codec</bdi> תלויה באנדרואיד; נגנים חיצוניים פותחים זרמים ביישום אחר.

#### <bdi dir="ltr">UDPXY settings</bdi> {/* #udpxy-settings */}
##### <bdi dir="ltr">Enable UDPXY support</bdi> {/* #enable-udxpy-support */}
הפעילו <bdi dir="ltr">UDPXY</bdi> רק לאחר הזנת כתובת שרת תקינה מסוג <bdi dir="ltr">HTTP/HTTPS</bdi>.
##### <bdi dir="ltr">UDPXY server URL</bdi> {/* #udpxy-server-url */}
אפשר להזין את הכתובת כאשר <bdi dir="ltr">UDPXY</bdi> כבוי. כתובת ריקה מותרת רק כאשר הוא כבוי; כתובת שאינה ריקה חייבת להיות כתובת <bdi dir="ltr">HTTP/HTTPS</bdi> תקינה.
##### <bdi dir="ltr">Overwrite stream protocol</bdi> {/* #overwrite-stream-protocol */}
בחרו את דריסת פרוטוקול הזרם כאשר <bdi dir="ltr">UDPXY</bdi> מופעל.
### <bdi dir="ltr">Advanced settings</bdi> {/* #advanced-settings */}
אפשרויות התאימות הייחודיות לפרופיל כוללות תיקוני <bdi dir="ltr">CSS</bdi>, זיהוי אמולטור, תיקוני צבע רקע, קבצים מקומיים ו־<bdi dir="ltr">AJAX</bdi>, ואירועי חזרה/מקשים לנגנים חיצוניים. אפשרויות האירועים <bdi dir="ltr">Back</bdi>, <bdi dir="ltr">Exit</bdi> ו־<bdi dir="ltr">OK</bdi> תלויות באפשרות אירוע החזרה לרשימת הערוצים.
שנו אותן רק אם הפורטל או הנגן החיצוני דורשים זאת.
