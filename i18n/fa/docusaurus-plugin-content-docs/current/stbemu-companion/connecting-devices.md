---
title: اتصال دستگاه‌ها
sidebar_label: اتصال دستگاه‌ها
---

# اتصال دستگاه‌ها {/* #connecting-devices */}

## کشف <bdi dir="ltr">StbEmu</bdi> {/* #discover-stbemu */}

1. تلفن یا تبلت و دستگاه <bdi dir="ltr">StbEmu</bdi> را به یک شبکهٔ محلی قابل‌دسترسی وصل کنید.
2. در <bdi dir="ltr">StbEmu</bdi>، **<bdi dir="ltr">Settings > Companion</bdi>** را باز و سرویس را فعال کنید. [تنظیمات <bdi dir="ltr">Companion</bdi> در <bdi dir="ltr">StbEmu</bdi>](../settings/companion.md) را ببینید.
3. صفحهٔ **<bdi dir="ltr">Devices</bdi>** در <bdi dir="ltr">Companion</bdi> را باز کنید. دستگاه‌های تأییدشده به صورت کارت‌های ذخیره‌شده ظاهر می‌شوند. کارت نصب <bdi dir="ltr">StbEmu</bdi> مورد نظر را باز کنید.

![صفحهٔ دستگاه‌ها در حال جست‌وجوی شبکهٔ محلی](/img/companion/devices-empty.png)

اگر چیزی ظاهر نشد، فعال بودن دسترسی <bdi dir="ltr">Companion</bdi> در <bdi dir="ltr">StbEmu</bdi> و مجوز دسترسی شبکهٔ محلی در <bdi dir="ltr">Android</bdi> را بررسی کنید. **<bdi dir="ltr">Retry</bdi>** را انتخاب کنید یا دستی وصل شوید.

### افزودن دستی نشانی {/* #add-an-address-manually */}

**<bdi dir="ltr">Add by IP address</bdi>** را انتخاب کنید. **<bdi dir="ltr">IPv4 or IPv6 address</bdi>** و درگاه نشان‌داده‌شده در <bdi dir="ltr">StbEmu</bdi> را وارد و **<bdi dir="ltr">Connect</bdi>** را انتخاب کنید. درگاه خالی از **<bdi dir="ltr">10000</bdi>** استفاده می‌کند. نشانی <bdi dir="ltr">IP</bdi> وارد کنید، نه نشانی وب یا نام میزبان. ورود دستی تأیید یا جفت‌سازی را دور نمی‌زند. دستگاه دارای جفت‌سازی ذخیره‌شدهٔ معتبر می‌تواند بدون کد جدید دوباره وصل شود.

![دستگاه ذخیره‌شده در انتظار جفت‌سازی](/img/companion/devices-saved.png)

## جفت کردن دستگاه {/* #pair-a-device */}

1. در **<bdi dir="ltr">Settings > Companion</bdi>** برنامهٔ <bdi dir="ltr">StbEmu</bdi>، جفت‌سازی را شروع کنید تا کد نمایش داده شود.
2. در صفحهٔ عملیات دستگاه در <bdi dir="ltr">Companion</bdi>، کد را در **<bdi dir="ltr">Eight-digit pairing code</bdi>** وارد کنید.
3. **<bdi dir="ltr">Pair device</bdi>** را انتخاب کنید و منتظر **<bdi dir="ltr">Connected</bdi>** بمانید.

![وارد کردن کد جفت‌سازی](/img/companion/pairing.png)

اگر کد منقضی شد، در <bdi dir="ltr">StbEmu</bdi> کد تازه‌ای نمایش دهید. اگر تعداد تلاش‌ها محدود شد، پیش از تلاش دوباره صبر کنید. تا زمانی که <bdi dir="ltr">StbEmu</bdi> آن را مجاز بداند، جفت‌سازی برای اتصال‌های بعدی ذخیره می‌شود. لغو دسترسی در <bdi dir="ltr">StbEmu</bdi> استفاده از مجوز ذخیره‌شده را نیز متوقف می‌کند.

## اتصال دوباره، تغییر نام یا حذف {/* #reconnect-rename-or-remove */}

**<bdi dir="ltr">Disconnect</bdi>** اتصال را می‌بندد و دستگاه ذخیره‌شده را نگه می‌دارد. برای اتصال دوباره کارت آن را باز و **<bdi dir="ltr">Connect</bdi>** را انتخاب کنید. تغییر شبکه می‌تواند اتصال را قطع کند؛ پس از بازگشت ارتباط محلی دوباره وصل شوید.

با دکمهٔ مداد (**<bdi dir="ltr">Rename device</bdi>**) یک نام محلی تعیین کنید. **<bdi dir="ltr">Use app name</bdi>** نام گزارش‌شده توسط <bdi dir="ltr">StbEmu</bdi> را برمی‌گرداند. تغییر نام اینجا نام خود <bdi dir="ltr">StbEmu</bdi> را عوض نمی‌کند.

دکمهٔ سطل زباله (**<bdi dir="ltr">Remove device</bdi>**) تأیید می‌خواهد. اتصال و جفت‌سازی ذخیره‌شده را از این تلفن حذف می‌کند، فایل‌های پشتیبان را نگه می‌دارد و چیزی را در <bdi dir="ltr">StbEmu</bdi> تغییر نمی‌دهد. دستگاه حذف‌شده با کشف خودکار دوباره ظاهر نمی‌شود. برای افزودن دوباره از **<bdi dir="ltr">Add by IP address</bdi>** استفاده و دوباره جفت کنید.
