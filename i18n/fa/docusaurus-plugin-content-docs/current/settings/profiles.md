---
id: profiles
title: نمایه‌ها
sidebar_label: نمایه‌ها
---

# نمایه‌های <bdi dir="ltr">STB</bdi> {/* #stb-profiles */}

**نمایهٔ <bdi dir="ltr">STB</bdi>** مجموعه‌ای از گزینه‌ها برای شبیه‌سازی گیرندهٔ دیجیتال در برنامه است. برنامه در اولین اجرا یک نمایه می‌سازد.
می‌توانید آن را ویرایش کنید یا نمایه‌های بیشتری برای بارگیری پرتال‌های مختلف روی همان دستگاه بیفزایید.
**<bdi dir="ltr">Settings > Profiles</bdi>** را باز و **<bdi dir="ltr">Add profile</bdi>** را انتخاب کنید یا نمایهٔ موجودی را برای ویرایش برگزینید.
نمای کلی گزینه‌ها را در **<bdi dir="ltr">Connection</bdi>**، **<bdi dir="ltr">Playback & device</bdi>** و **<bdi dir="ltr">Manage profile</bdi>** گروه‌بندی می‌کند.
عملیات موجود به نسخهٔ برنامه و محدودیت‌های نمایه بستگی دارند. نمایهٔ فعال را نمی‌توان حذف کرد؛
پیش از حذف آن به نمایهٔ دیگری بروید. حذف نیازمند تأیید است.

ویرایش متن و انتخاب به تأیید نیاز دارد؛ کلیدها فوراً ذخیره می‌شوند. [ذخیرهٔ تغییرات](/settings#saving-changes) را برای
خطاهای اعتبارسنجی، ویرایش‌های متداخل و تغییرات ذخیره‌شده‌ای که به تازه‌سازی هنگام اجرا نیاز دارند ببینید.

<bdi dir="ltr">StbEmu</bdi> هیچ رسانه یا فهرست پخش <bdi dir="ltr">IPTV</bdi> را ارائه، میزبانی یا فهرست‌بندی نمی‌کند.
کاربران باید حق قانونی دسترسی به محتوایی را که از طریق شبیه‌ساز استفاده می‌کنند داشته باشند.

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
نام نمایه؛ هر رشتهٔ متنی غیرخالی مجاز است.

### <bdi dir="ltr">Portal settings</bdi> {/* #portal-settings */}
گزینه‌های مخصوص پرتال.
##### <bdi dir="ltr">Portal URL</bdi> {/* #portal-url */}
یک نشانی مطلق **<bdi dir="ltr">http://</bdi>** یا **<bdi dir="ltr">https://</bdi>** وارد کنید. میزبان‌های شبکهٔ محلی، <bdi dir="ltr">localhost</bdi>، نشانی‌های <bdi dir="ltr">IPv6</bdi> و نام‌های دامنهٔ بین‌المللی پشتیبانی می‌شوند. نشانی شبکه نباید فاصله داشته باشد.
برای پرتال داخلی، مسیر مطلق فایل یا نشانی مطلق پشتیبانی‌شدهٔ **<bdi dir="ltr">file://</bdi>** نیز پذیرفته می‌شود. ویرایشگر بازطراحی‌شده نشانی <bdi dir="ltr">FTP</bdi> را نمی‌پذیرد.

##### <bdi dir="ltr">Portal language</bdi> {/* #portal-language */}
زبان پیش‌فرض پرتال که با کد دوحرفی [<bdi dir="ltr">ISO 639-1</bdi>](https://en.wikipedia.org/wiki/ISO_639-1) مشخص می‌شود.

#### <bdi dir="ltr">HTTP Proxy settings</bdi> {/* #http-proxy-settings */}
تنظیمات پراکسی <bdi dir="ltr">HTTP</bdi>.

##### <bdi dir="ltr">Use HTTP proxy</bdi> {/* #use-http-proxy */}
اگر می‌خواهید از پراکسی <bdi dir="ltr">HTTP</bdi> استفاده کنید این گزینه را فعال کنید.

##### <bdi dir="ltr">Proxy host name</bdi> {/* #proxy-host-name */}
میزبان پراکسی از درگاه آن جداست؛ میزبان پیش‌فرض <bdi dir="ltr">127.0.0.1</bdi> است.
##### <bdi dir="ltr">Proxy port</bdi> {/* #proxy-port */}
پیش‌فرض: <bdi dir="ltr">3128</bdi>. ویرایشگرهای میزبان و درگاه فقط وقتی **<bdi dir="ltr">Use HTTP proxy</bdi>** فعال است در دسترس‌اند.

##### <bdi dir="ltr">Portal is internal</bdi> {/* #portal-is-internal */}
برای استفاده از پرتال داخلی دستگاه‌های <bdi dir="ltr">MAG</bdi> فعال کنید. نشانی محلی پرتال آن را خودکار فعال و کلید را غیرقابل‌استفاده می‌کند. تغییر به نشانی شبکه، تنظیم خودکار پرتال داخلی را پاک می‌کند.

##### <bdi dir="ltr">Internal portal URL</bdi> {/* #internal-portal-url */}
برای مسیر محلی یا نشانی فایل از فیلد **<bdi dir="ltr">Portal URL</bdi>** استفاده کنید؛ ویرایشگر جداگانه‌ای برای نشانی داخلی وجود ندارد.

برای نصب پرتال، **<bdi dir="ltr">Settings > Profiles</bdi> > نمایهٔ شما > <bdi dir="ltr">Portal settings</bdi>** را باز کنید، از عمل نصب استفاده کنید و بایگانی آن را انتخاب کنید. منتظر استخراج بمانید،
سپس نشانی محلی پیشنهادشده را تأیید کنید. نصب فایل‌ها و پذیرفتن نشانی دو مرحلهٔ جدا هستند.
برای حذف پرتال داخلی نصب‌شده از عمل حذف در **<bdi dir="ltr">Portal settings</bdi>** استفاده کنید.

### <bdi dir="ltr">STB configuration</bdi> {/* #stb-configuration */}
تنظیمات اصلی شبیه‌سازی.

#### <bdi dir="ltr">STB Model</bdi> {/* #stb-model */}
مدل <bdi dir="ltr">STB</bdi> برای شبیه‌سازی.

#### <bdi dir="ltr">Firmware</bdi> {/* #firmware */}
**میان‌افزار** مورد شبیه‌سازی؛ هیچ میان‌افزار واقعی نصب نمی‌شود. برخی پرتال‌ها به میان‌افزار مشخصی نیاز دارند.
در این صورت، اگر در فهرست موجود است آن را انتخاب کنید.
بیشتر مدل‌های <bdi dir="ltr">STB</bdi> پشتیبانی‌شده فقط میان‌افزار **<bdi dir="ltr">Generic</bdi>** را دارند که معمولاً نمایندهٔ آخرین نسخه است.

گزینه‌های میان‌افزار موجود:
* <bdi dir="ltr">Generic</bdi>: معمولاً آخرین میان‌افزار موجود.
* <bdi dir="ltr">Custom</bdi> (فقط <bdi dir="ltr">MAG 250</bdi>): میان‌افزار قابل‌سفارشی‌سازی. اگر باید تنظیمات خاص میان‌افزار را تغییر دهید، از این گزینه استفاده کنید.

بیشتر کاربران بهتر است از میان‌افزار **<bdi dir="ltr">Generic</bdi>** (انتخاب پیش‌فرض) استفاده کنند.

#### <bdi dir="ltr">Firmware settings</bdi> {/* #firmware-settings */}
این گزینه فقط با میان‌افزار **<bdi dir="ltr">Custom</bdi>** در دسترس است (در حال حاضر فقط برای <bdi dir="ltr">MAG 250</bdi> پشتیبانی می‌شود).
نسخه‌های موتور پخش، <bdi dir="ltr">JavaScript API</bdi> و <bdi dir="ltr">STB API</bdi> و نیز نسخه، توضیح و تاریخ تصویر میان‌افزار را تنظیم کنید.
پیش از ویرایش رشتهٔ <bdi dir="ltr">User Agent</bdi> سفارشی، استفاده از آن را فعال کنید.

#### <bdi dir="ltr">User Agent</bdi> {/* #user-agent */}
رشتهٔ <bdi dir="ltr">User Agent</bdi> برای مرورگر وب برنامه.

#### <bdi dir="ltr">Screen resolution</bdi> {/* #screen-resolution */}
وضوح صفحهٔ شبیه‌سازی‌شده؛ این گزینه وضوح واقعی نمایشگر را تغییر نمی‌دهد.
وضوحی را انتخاب کنید که پرتال پشتیبانی می‌کند، معمولاً **<bdi dir="ltr">1280x720</bdi>**.

#### <bdi dir="ltr">MAC address</bdi> {/* #mac-address */}
نشانی <bdi dir="ltr">MAC</bdi> دستگاه شبیه‌سازی‌شده. می‌توانید از نشانی <bdi dir="ltr">MAC</bdi> یک دستگاه واقعی <bdi dir="ltr">MAG 250</bdi> که مالک آن هستید استفاده کنید،
یا ۱۲ رقم تصادفی در مبنای ۱۶ (<bdi dir="ltr">0–9</bdi>، <bdi dir="ltr">A–F</bdi>) را به صورت جفت‌های جداشده با دونقطه وارد کنید. [^wrong_mac]

بیشتر پرتال‌ها می‌خواهند نشانی <bdi dir="ltr">MAC</bdi> با <bdi dir="ltr">00:1A:79</bdi> آغاز شود.

[^wrong_mac]: در برخی دستگاه‌هایی که فقط <bdi dir="ltr">Wi-Fi</bdi> دارند، نشانی <bdi dir="ltr">MAC</bdi> تولیدشده ممکن است **<bdi dir="ltr">00:1A:79:00:00:00</bdi>** باشد.
    این یعنی برنامه به دلیل محدودیت‌های <bdi dir="ltr">Android</bdi> نتوانسته نشانی را درست تشخیص دهد.
    بخش **<bdi dir="ltr">00:00:00</bdi>** را با ارقام تصادفی در مبنای ۱۶ جایگزین کنید و دونقطه‌های بین جفت‌ها را نگه دارید.

#### <bdi dir="ltr">Serial number</bdi> {/* #serial-number */}
شمارهٔ سریال دستگاه شبیه‌سازی‌شده. بیشتر پرتال‌ها آن را بررسی نمی‌کنند، پس معمولاً هر رشتهٔ متنی کار می‌کند.

#### <bdi dir="ltr">Device ID</bdi> {/* #device-id */}
تنظیمات شناسهٔ دستگاه.

##### <bdi dir="ltr">Use MAC-based device ID</bdi> {/* #use-mac-based-device-id */}
شناسهٔ دستگاه را از نشانی <bdi dir="ltr">MAC</bdi> دستگاه بسازید. پس از فعال یا غیرفعال کردن این گزینه، **<bdi dir="ltr">Reset device ID</bdi>** را فشار دهید
تا شناسه دوباره تولید شود.

##### <bdi dir="ltr">Send Device ID</bdi> {/* #send-device-id */}
وقتی پرتال شناسهٔ دستگاه را درخواست می‌کند آن را بفرستید. در صورت غیرفعال بودن، برنامه رشتهٔ خالی می‌فرستد.

##### <bdi dir="ltr">Device ID random seed</bdi> {/* #device-id-random-seed */}
مقدار اولیهٔ تولید شناسهٔ دستگاه. در همهٔ دستگاه‌هایی که نشانی پرتال و
نشانی <bdi dir="ltr">MAC</bdi> یکسان دارند از مقدار اولیهٔ یکسان استفاده کنید. تأیید مقدار اولیهٔ تغییریافته، شناسه‌ها را خودکار دوباره تولید می‌کند.
اگر می‌خواهید مقدار اولیه بماند، <bdi dir="ltr">Reset</bdi> را نزنید؛ <bdi dir="ltr">Reset</bdi> آن را پاک می‌کند.

##### <bdi dir="ltr">Device ID value</bdi> {/* #device-id-value */}
شناسهٔ دستگاه. مقدار تولیدشده را استفاده کنید یا مقدار خودتان را وارد کنید.

##### <bdi dir="ltr">Custom device ID 2 and signature</bdi> {/* #custom-device-id-2-and-signature */}
برای ویرایش <bdi dir="ltr">Device ID 2</bdi> و امضا این گزینه را فعال کنید.

##### <bdi dir="ltr">Device ID 2</bdi> {/* #device-id-2 */}
##### <bdi dir="ltr">Signature</bdi> {/* #signature */}
##### <bdi dir="ltr">Reset device ID to default value</bdi> {/* #reset-device-id-to-default-value */}
پس از تأیید، مقدار اولیه پاک و **<bdi dir="ltr">Device ID</bdi>**، **<bdi dir="ltr">Device ID 2</bdi>** و امضا از مقادیر فعلی نمایه دوباره تولید می‌شوند. سایر تنظیمات نمایه حفظ می‌شوند.

ویرایش دستی **<bdi dir="ltr">Device ID</bdi>** فقط وقتی **<bdi dir="ltr">Send Device ID</bdi>** فعال و شناسه‌های مبتنی بر <bdi dir="ltr">MAC</bdi> غیرفعال باشند در دسترس است.
ویرایش **<bdi dir="ltr">Device ID 2</bdi>** و **<bdi dir="ltr">Signature</bdi>** همچنین به **<bdi dir="ltr">Custom device ID 2 and signature</bdi>** نیاز دارد.
مقادیر خودکار وقتی ویرایش در دسترس نیست همچنان خواندنی هستند.

#### <bdi dir="ltr">Hardware settings</bdi> {/* #hardware-settings */}
##### <bdi dir="ltr">Vendor</bdi> {/* #vendor */}
##### <bdi dir="ltr">Hardware version</bdi> {/* #hardware-version */}

گزینه‌های دستگاه شامل سازگاری <bdi dir="ltr">Ministra</bdi> و تغییر مسیر مرورگر هم هستند. فقط در صورت نیاز پرتال آن‌ها را تغییر دهید.

### <bdi dir="ltr">Media player settings</bdi> {/* #media-player-settings */}

تنظیمات پخش‌کنندهٔ رسانه برای این نمایه.
#### <bdi dir="ltr">Media player</bdi> {/* #media-player */}
پخش‌کنندهٔ پیش‌فرض این نمایه را انتخاب کنید.

فهرست شامل انتخاب خودکار، <bdi dir="ltr">Exo</bdi>، پخش‌کنندهٔ داخلی <bdi dir="ltr">Android</bdi> و پخش‌کنندهٔ خارجی است،
به‌اضافهٔ پخش‌کننده‌های دیگری که در ساخت شما موجودند. از گزینه‌های نمایش‌داده‌شده در برنامه انتخاب کنید.
پشتیبانی کدک پخش‌کنندهٔ داخلی به <bdi dir="ltr">Android</bdi> بستگی دارد؛ پخش‌کننده‌های خارجی جریان‌ها را در برنامهٔ دیگری باز می‌کنند.

#### <bdi dir="ltr">UDPXY settings</bdi> {/* #udpxy-settings */}
##### <bdi dir="ltr">Enable UDPXY support</bdi> {/* #enable-udxpy-support */}
<bdi dir="ltr">UDPXY</bdi> را فقط پس از وارد کردن نشانی معتبر سرور <bdi dir="ltr">HTTP/HTTPS</bdi> فعال کنید.
##### <bdi dir="ltr">UDPXY server URL</bdi> {/* #udpxy-server-url */}
می‌توانید نشانی را وقتی <bdi dir="ltr">UDPXY</bdi> خاموش است وارد کنید. نشانی خالی فقط در حالت خاموش مجاز است؛ نشانی غیرخالی باید <bdi dir="ltr">HTTP/HTTPS</bdi> معتبر باشد.
##### <bdi dir="ltr">Overwrite stream protocol</bdi> {/* #overwrite-stream-protocol */}
وقتی <bdi dir="ltr">UDPXY</bdi> فعال است، پروتکل جایگزین جریان را انتخاب کنید.
### <bdi dir="ltr">Advanced settings</bdi> {/* #advanced-settings */}
گزینه‌های سازگاری هر نمایه شامل وصله‌های <bdi dir="ltr">CSS</bdi>، تشخیص شبیه‌ساز، اصلاح رنگ پس‌زمینه، فایل محلی و <bdi dir="ltr">AJAX</bdi>،
و رویدادهای بازگشت/دکمه برای پخش‌کننده‌های خارجی است. گزینه‌های رویداد <bdi dir="ltr">Back</bdi>، <bdi dir="ltr">Exit</bdi> و <bdi dir="ltr">OK</bdi> به گزینهٔ رویداد بازگشت به فهرست کانال بستگی دارند.
فقط وقتی پرتال یا پخش‌کنندهٔ خارجی به آن نیاز دارد این‌ها را تغییر دهید.
