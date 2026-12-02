---
id: profiles
title: Профили
sidebar_label: Профили
---

# STB профили {/* #stb-profiles */}

**STB профил** је скуп опција за емулацију дигиталног пријемника у апликацији. Апликација прави један профил при првом покретању.
Можете га уредити или додати још профила да бисте учитавали различите портале на истом уређају.
Да направите профил, двапут додирните екран да прикажете мени на врху или са стране [^1].
Изаберите **Settings**, затим **Profiles**, где можете додавати или уређивати профиле.

StbEmu не пружа, не хостује нити индексира медијске садржаје или IPTV листе за репродукцију.
Корисници морају имати законско право на садржај коме приступају преко емулатора.

[^1]: Ако користите 3D даљински управљач или миша, померите показивач, кликните на екран и отворите мени апликације на врху.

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
    - [IP address](#ip-address)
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
URL адреса портала. Мора почети шемом (**http://**, **https://**, **ftp://** итд.).

##### Portal language {/* #portal-language */}
Подразумевани језик портала, наведен двословним кодом језика према стандарду [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Подешавања HTTP проксија.

##### Use HTTP proxy {/* #use-http-proxy */}
Укључите ако желите да користите HTTP прокси.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Укључите ову опцију да користите интерни портал за MAG уређаје.

##### Internal portal URL {/* #internal-portal-url */}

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
Користите је да подесите посебне опције фирмвера, као што су верзија или прилагођени User Agent низ.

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
MAC адресу. Притисните **Reset device ID** после промене ове вредности.

##### Device ID value {/* #device-id-value */}
Идентификатор уређаја. Користите генерисану вредност или унесите сопствену.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Укључите ову опцију за уређивање Device ID 2 и потписа.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Поново генеришите **Device ID**, **Device ID 2** и потпис.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
IP адреса која се шаље порталу на захтев. Ово је емулирана адреса, а не стварна IP адреса уређаја.
Већина портала не користи овај податак, па га обично не морате мењати.
### Media player settings {/* #media-player-settings */}

Подешавања медијског плејера за овај профил.
#### Media player {/* #media-player */}
Изаберите подразумевани медијски плејер за овај профил.

| Плејер          | Опис                                                                                                                                          | Коментар                                                 |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo             | [GitHub](https://github.com/google/ExoPlayer)                                                                                                        | Подразумевани плејер, препоручен за већину уређаја |
| VLC             | [Веб-сајт](https://www.videolan.org)                                                                                                                 |                                                         |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk             | [GitHub](https://github.com/bilibili/ijkplayer)                                                                                                      | Не подржава титлове                               |
| Internal player | Користи Android плејер. Подржани кодеци зависе од верзије Android-а на уређају.                                                          | Не подржава титлове                               |
| External player | Користите готово било који спољни плејер. Интеграција са емулатором није доступна; медијски стримови се отварају у другој апликацији. |                                                         |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
