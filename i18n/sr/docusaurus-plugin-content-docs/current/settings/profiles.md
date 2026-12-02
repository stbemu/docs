---
id: profiles
title: Профили
sidebar_label: Профили
---

# STB профили {/* #stb-profiles */}

**STB профил** је скуп опција за емулацију дигиталног пријемника у апликацији. Апликација прави један профил при првом покретању.
Можете га уредити или додати још профила да бисте учитавали различите портале на истом уређају.
Отворите **Settings > Profiles** и изаберите **Add profile** или постојећи профил да га уредите.
Преглед групише опције у **Connection**, **Playback & device** и **Manage profile**.
Доступне радње зависе од издања апликације и ограничења профила. Активни профил се не може обрисати;
пре брисања пређите на други профил. Брисање захтева потврду.

Измене текста и избора захтевају потврду; прекидачи се одмах чувају. Погледајте [Чување промена](/settings#saving-changes)
за грешке при валидацији, сукобљене измене и сачуване промене које захтевају освежавање током рада.

StbEmu не пружа, не хостује нити индексира медијске садржаје или IPTV листе за репродукцију.
Корисници морају имати законско право на садржај коме приступају преко емулатора.

- [Profile name](#profile-name)
- [Portal settings](#portal-settings)
    - [Portal URL](#portal-url)
    - [Portal language](#portal-language)
    - [HTTP Proxy settings](#http-proxy-settings)
        - [Use HTTP proxy](#use-http-proxy)
        - [Proxy host name](#proxy-host-name)
        - [Proxy port](#proxy-port)
    - [Portal is internal](#portal-is-internal)
    - [Internal portal URL](#internal-portal-url)
- [STB configuration](#stb-configuration)
    - [STB Model](#stb-model)
    - [Firmware](#firmware)
    - [Firmware settings](#firmware-settings)
    - [User Agent](#user-agent)
    - [Screen resolution](#screen-resolution)
    - [MAC address](#mac-address)
    - [Serial number](#serial-number)
    - [Device ID](#device-id)
        - [Use MAC-based device ID](#use-mac-based-device-id)
        - [Send Device ID](#send-device-id)
        - [Device ID random seed](#device-id-random-seed)
        - [Device ID](#device-id-value)
        - [Custom device ID 2 and signature](#custom-device-id-2-and-signature)
        - [Device ID 2](#device-id-2)
        - [Signature](#signature)
        - [Reset device ID to default value](#reset-device-id-to-default-value)
    - [Hardware settings](#hardware-settings)
        - [Vendor](#vendor)
        - [Hardware version](#hardware-version)
- [Media player settings](#media-player-settings)
    - [Media player](#media-player)
    - [UDPXY settings](#udpxy-settings)
        - [Enable UDPXY support](#enable-udxpy-support)
        - [UDPXY server URL](#udpxy-server-url)
        - [Overwrite stream protocol](#overwrite-stream-protocol)
- [Advanced settings](#advanced-settings)

### Profile name {/* #profile-name */}
Име профила. Може бити било који непразан текстуални низ.

### Portal settings {/* #portal-settings */}
Опције које се односе на одређени портал.
##### Portal URL {/* #portal-url */}
Унесите апсолутну **http://** или **https://** URL адресу. Подржани су рачунари на локалној мрежи, localhost, IPv6 адресе и међународна имена домена. Мрежне URL адресе не смеју садржати размаке или друге беле знакове.
За интерни портал прихвата се и апсолутна путања у систему датотека или подржана апсолутна **file://** URL адреса. Редизајнирани уређивач не прихвата FTP URL адресе.

##### Portal language {/* #portal-language */}
Подразумевани језик портала, наведен двословним кодом језика према стандарду [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Подешавања HTTP проксија.

##### Use HTTP proxy {/* #use-http-proxy */}
Укључите ако желите да користите HTTP прокси.

##### Proxy host name {/* #proxy-host-name */}
Адреса прокси сервера је одвојена од порта; подразумевана адреса је 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Подразумевано: 3128. Уређивачи адресе и порта доступни су само док је **Use HTTP proxy** укључено.

##### Portal is internal {/* #portal-is-internal */}
Укључите ову опцију да користите интерни портал за MAG уређаје. Локална URL адреса портала аутоматски је укључује и чини прекидач недоступним. Промена на мрежну URL адресу уклања аутоматско подешавање интерног портала.

##### Internal portal URL {/* #internal-portal-url */}
Користите поље **Portal URL** за локалну путању или URL адресу датотеке; не постоји засебан уређивач интерне URL адресе.

Да инсталирате портал, отворите **Settings > Profiles > ваш профил > Portal settings**, употребите радњу за инсталацију и изаберите његову архиву. Сачекајте распакивање,
затим потврдите понуђену локалну URL адресу. Инсталирање датотека и прихватање URL адресе су засебни кораци.
Користите радњу уклањања у **Portal settings** да уклоните инсталирани интерни портал.

### STB configuration {/* #stb-configuration */}
Главна подешавања емулације.

#### STB Model {/* #stb-model */}
STB модел који ће се емулирати.

#### Firmware {/* #firmware */}
**Фирмвер** који ће се емулирати; стварни фирмвер се не инсталира. Неки портали захтевају одређени фирмвер.
У том случају изаберите га са списка ако је доступан.
Већина подржаних STB модела нуди само фирмвер **Generic**, који обично представља најновију верзију.

Доступне опције фирмвера:
* Generic: обично најновији доступни фирмвер.
* Custom (само MAG 250): прилагодљив фирмвер. Користите га ако треба да мењате одређена подешавања фирмвера.

Већина корисника треба да користи фирмвер **Generic** (подразумевано изабран).

#### Firmware settings {/* #firmware-settings */}
Ова опција је доступна само уз фирмвер **Custom** (тренутно подржан само за MAG 250).
Подесите верзије погона плејера, JavaScript API-ја и STB API-ја, као и верзију, опис и датум слике фирмвера.
Укључите употребу прилагођеног User Agent-а пре уређивања његовог низа.

#### User Agent {/* #user-agent */}
User Agent низ веб прегледача апликације.

#### Screen resolution {/* #screen-resolution */}
Резолуција екрана која ће се емулирати; ово не мења стварну резолуцију екрана.
Изаберите резолуцију коју портал подржава, обично **1280x720**.

#### MAC address {/* #mac-address */}
MAC адреса емулираног уређаја. Можете користити MAC адресу стварног MAG 250 уређаја који поседујете
или 12 насумичних хексадецималних цифара (0–9, A–F), груписаних у парове раздвојене двотачкама. [^wrong_mac]

Већина портала захтева да MAC адреса почиње са 00:1A:79.

[^wrong_mac]: На неким уређајима који имају само Wi-Fi, генерисана MAC адреса може бити **00:1A:79:00:00:00**.
    То значи да апликација није могла исправно да је открије због ограничења Android-а.
    Замените део **00:00:00** насумичним хексадецималним цифрама, задржавајући двотачке између парова.

#### Serial number {/* #serial-number */}
Серијски број емулираног уређаја. Већина портала га не проверава, па обично одговара било који текстуални низ.

#### Device ID {/* #device-id */}
Подешавања идентификатора уређаја.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Генеришите идентификатор уређаја на основу његове MAC адресе. Притисните **Reset device ID** после укључивања или
искључивања ове опције да поново генеришете идентификатор.

##### Send Device ID {/* #send-device-id */}
Шаљите идентификатор уређаја када га портал затражи. Ако је искључено, апликација шаље празан низ.

##### Device ID random seed {/* #device-id-random-seed */}
Почетна вредност за генерисање идентификатора уређаја. Користите исту почетну вредност на свим уређајима који користе исту URL адресу портала и
MAC адресу. Потврда промењене почетне вредности аутоматски поново генерише идентификаторе.
Немојте притискати Reset ако желите да задржите почетну вредност: Reset је брише.

##### Device ID value {/* #device-id-value */}
Идентификатор уређаја. Користите генерисану вредност или унесите сопствену.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Укључите ову опцију за уређивање Device ID 2 и потписа.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Након потврде, почетна вредност се брише, а **Device ID**, **Device ID 2** и потпис поново се генеришу на основу тренутних вредности профила. Остала подешавања профила се задржавају.

Ручно уређивање **Device ID** је доступно само када је **Send Device ID** укључено, а идентификатори засновани на MAC адреси искључени.
Уређивање **Device ID 2** и **Signature** захтева и **Custom device ID 2 and signature**.
Аутоматски изведене вредности остају читљиве и када уређивање није доступно.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Опције уређаја укључују и компатибилност са Ministra-ом и преусмеравање прегледача. Мењајте их само према захтевима портала.

### Media player settings {/* #media-player-settings */}

Подешавања медијског плејера за овај профил.
#### Media player {/* #media-player */}
Изаберите подразумевани медијски плејер за овај профил.

Списак укључује аутоматски избор, Exo, Android-ов интерни плејер и спољни плејер,
као и додатне плејере доступне у вашем издању. Изаберите неку од опција приказаних у апликацији.
Подршка за кодеке интерног плејера зависи од Android-а; спољни плејери отварају стримове у другој апликацији.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Укључите UDPXY тек након уноса важеће HTTP/HTTPS URL адресе сервера.
##### UDPXY server URL {/* #udpxy-server-url */}
URL адресу можете унети док је UDPXY искључен. Празна URL адреса је дозвољена само док је искључен; непразна адреса мора бити важећа HTTP/HTTPS адреса.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Изаберите протокол који ће заменити протокол стрима када је UDPXY укључен.
### Advanced settings {/* #advanced-settings */}
Опције компатибилности појединачног профила укључују CSS закрпе, откривање емулатора, исправке боје позадине, локалних датотека и AJAX-а,
као и догађаје повратка и тастера за спољне плејере. Опције догађаја Back, Exit и OK зависе од опције догађаја повратка на списак канала.
Мењајте их само када то захтевају портал или спољни плејер.
