---
id: profiles
title: نمایه‌ها
sidebar_label: نمایه‌ها
---

# نمایه‌های <bdi dir="ltr">STB</bdi> {/* #stb-profiles */}

**نمایهٔ <bdi dir="ltr">STB</bdi>** مجموعه‌ای از گزینه‌ها برای شبیه‌سازی گیرندهٔ دیجیتال در برنامه است. برنامه در اولین اجرا یک نمایه می‌سازد.
می‌توانید آن را ویرایش کنید یا نمایه‌های بیشتری برای بارگیری پرتال‌های مختلف روی همان دستگاه بیفزایید.
برای ساخت نمایه، صفحه را دو بار لمس کنید تا منو در بالا یا کنار ظاهر شود [^1].
**<bdi dir="ltr">Settings</bdi>** و سپس **<bdi dir="ltr">Profiles</bdi>** را انتخاب کنید؛ آنجا می‌توانید نمایه بیفزایید یا ویرایش کنید.

<bdi dir="ltr">StbEmu</bdi> هیچ رسانه یا فهرست پخش <bdi dir="ltr">IPTV</bdi> را ارائه، میزبانی یا فهرست‌بندی نمی‌کند.
کاربران باید حق قانونی دسترسی به محتوایی را که از طریق شبیه‌ساز استفاده می‌کنند داشته باشند.

[^1]: اگر از کنترل سه‌بعدی یا ماوس استفاده می‌کنید، نشانگر را حرکت دهید، روی صفحه کلیک کنید و منوی برنامه را در بالا باز کنید.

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
    - [<bdi dir="ltr">IP address</bdi>](#ip-address)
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
نشانی پرتال. باید با طرحی مانند **<bdi dir="ltr">http://</bdi>**، **<bdi dir="ltr">https://</bdi>**، **<bdi dir="ltr">ftp://</bdi>** و غیره شروع شود.

##### <bdi dir="ltr">Portal language</bdi> {/* #portal-language */}
زبان پیش‌فرض پرتال که با کد دوحرفی [<bdi dir="ltr">ISO 639-1</bdi>](https://en.wikipedia.org/wiki/ISO_639-1) مشخص می‌شود.

#### <bdi dir="ltr">HTTP Proxy settings</bdi> {/* #http-proxy-settings */}
تنظیمات پراکسی <bdi dir="ltr">HTTP</bdi>.

##### <bdi dir="ltr">Use HTTP proxy</bdi> {/* #use-http-proxy */}
اگر می‌خواهید از پراکسی <bdi dir="ltr">HTTP</bdi> استفاده کنید این گزینه را فعال کنید.

##### <bdi dir="ltr">Proxy host name</bdi> {/* #proxy-host-name */}
##### <bdi dir="ltr">Proxy port</bdi> {/* #proxy-port */}

##### <bdi dir="ltr">Portal is internal</bdi> {/* #portal-is-internal */}
برای استفاده از پرتال داخلی دستگاه‌های <bdi dir="ltr">MAG</bdi> این گزینه را فعال کنید.

##### <bdi dir="ltr">Internal portal URL</bdi> {/* #internal-portal-url */}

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
برای پیکربندی تنظیمات خاص میان‌افزار، مانند نسخه یا رشتهٔ <bdi dir="ltr">User Agent</bdi> سفارشی استفاده کنید.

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
نشانی <bdi dir="ltr">MAC</bdi> یکسان دارند از مقدار اولیهٔ یکسان استفاده کنید. پس از تغییر این مقدار، **<bdi dir="ltr">Reset device ID</bdi>** را فشار دهید.

##### <bdi dir="ltr">Device ID value</bdi> {/* #device-id-value */}
شناسهٔ دستگاه. مقدار تولیدشده را استفاده کنید یا مقدار خودتان را وارد کنید.

##### <bdi dir="ltr">Custom device ID 2 and signature</bdi> {/* #custom-device-id-2-and-signature */}
برای ویرایش <bdi dir="ltr">Device ID 2</bdi> و امضا این گزینه را فعال کنید.

##### <bdi dir="ltr">Device ID 2</bdi> {/* #device-id-2 */}
##### <bdi dir="ltr">Signature</bdi> {/* #signature */}
##### <bdi dir="ltr">Reset device ID to default value</bdi> {/* #reset-device-id-to-default-value */}
**<bdi dir="ltr">Device ID</bdi>**، **<bdi dir="ltr">Device ID 2</bdi>** و امضا را دوباره تولید کنید.

#### <bdi dir="ltr">Hardware settings</bdi> {/* #hardware-settings */}
##### <bdi dir="ltr">Vendor</bdi> {/* #vendor */}
##### <bdi dir="ltr">Hardware version</bdi> {/* #hardware-version */}

#### <bdi dir="ltr">IP address</bdi> {/* #ip-address */}
نشانی <bdi dir="ltr">IP</bdi> که در صورت درخواست به پرتال فرستاده می‌شود. این نشانی شبیه‌سازی‌شده است، نه <bdi dir="ltr">IP</bdi> واقعی دستگاه.
بیشتر پرتال‌ها از این اطلاعات استفاده نمی‌کنند، پس معمولاً نیازی به تغییر نیست.
### <bdi dir="ltr">Media player settings</bdi> {/* #media-player-settings */}

تنظیمات پخش‌کنندهٔ رسانه برای این نمایه.
#### <bdi dir="ltr">Media player</bdi> {/* #media-player */}
پخش‌کنندهٔ پیش‌فرض این نمایه را انتخاب کنید.

| پخش‌کننده | توضیح | نکته |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| <bdi dir="ltr">Exo</bdi> | [<bdi dir="ltr">GitHub</bdi>](https://github.com/google/ExoPlayer) | پخش‌کنندهٔ پیش‌فرض، پیشنهادشده برای بیشتر دستگاه‌ها |
| <bdi dir="ltr">VLC</bdi> | [وب‌سایت](https://www.videolan.org) | |
| <bdi dir="ltr">MPV</bdi>             | [<bdi dir="ltr">GitHub</bdi>](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| <bdi dir="ltr">Ijk</bdi> | [<bdi dir="ltr">GitHub</bdi>](https://github.com/bilibili/ijkplayer) | از زیرنویس پشتیبانی نمی‌کند |
| <bdi dir="ltr">Internal player</bdi> | از پخش‌کنندهٔ <bdi dir="ltr">Android</bdi> استفاده می‌کند. پشتیبانی کدک به نسخهٔ <bdi dir="ltr">Android</bdi> دستگاه بستگی دارد. | از زیرنویس پشتیبانی نمی‌کند |
| <bdi dir="ltr">External player</bdi> | از تقریباً هر پخش‌کنندهٔ خارجی استفاده کنید. یکپارچگی با شبیه‌ساز موجود نیست؛ جریان‌ها در برنامهٔ دیگری باز می‌شوند. | |

#### <bdi dir="ltr">UDPXY settings</bdi> {/* #udpxy-settings */}
##### <bdi dir="ltr">Enable UDPXY support</bdi> {/* #enable-udxpy-support */}
##### <bdi dir="ltr">UDPXY server URL</bdi> {/* #udpxy-server-url */}
##### <bdi dir="ltr">Overwrite stream protocol</bdi> {/* #overwrite-stream-protocol */}
### <bdi dir="ltr">Advanced settings</bdi> {/* #advanced-settings */}
