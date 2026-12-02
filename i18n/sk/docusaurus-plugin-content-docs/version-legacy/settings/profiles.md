---
id: profiles
title: Profily
sidebar_label: Profily
---

# Profily STB {/* #stb-profiles */}

**Profil STB** je súbor možností na emuláciu set-top boxu v aplikácii. Pri prvom spustení aplikácia vytvorí jeden profil.
Môžete ho upraviť alebo pridať ďalšie profily a načítavať tak rôzne portály na tom istom zariadení.
Na vytvorenie profilu dvakrát klepnite na obrazovku, čím zobrazíte ponuku hore alebo na boku [^1].
Vyberte **Settings** a potom **Profiles**, kde môžete pridávať alebo upravovať profily.

StbEmu neposkytuje, nehostuje ani neindexuje žiadne médiá ani zoznamy IPTV.
Používatelia musia mať zákonné právo pristupovať k obsahu prostredníctvom emulátora.

[^1]: Ak používate 3D ovládač alebo myš, posuňte ukazovateľ, kliknite na obrazovku a otvorte ponuku aplikácie v hornej časti.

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
Názov profilu. Môže to byť ľubovoľný neprázdny reťazec.

### Portal settings {/* #portal-settings */}
Možnosti konkrétneho portálu.
##### Portal URL {/* #portal-url */}
Adresa URL portálu. Musí začínať schémou (**http://**, **https://**, **ftp://** atď.).

##### Portal language {/* #portal-language */}
Predvolený jazyk portálu zadaný dvojpísmenovým kódom jazyka [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Nastavenia HTTP proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Zapnite, ak chcete používať HTTP proxy.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Túto možnosť zapnite na používanie interného portálu pre zariadenia MAG.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Hlavné nastavenia emulácie.

#### STB Model {/* #stb-model */}
Model STB, ktorý sa má emulovať.

#### Firmware {/* #firmware */}
**Firmvér**, ktorý sa má emulovať; žiadny skutočný firmvér sa neinštaluje. Niektoré portály vyžadujú konkrétny firmvér.
V takom prípade ho vyberte zo zoznamu, ak je dostupný.
Väčšina podporovaných modelov STB ponúka iba firmvér **Generic**, ktorý zvyčajne predstavuje najnovšiu verziu.

Dostupné možnosti firmvéru:
* Generic: zvyčajne najnovší dostupný firmvér.
* Custom (iba MAG 250): prispôsobiteľný firmvér. Použite ho, ak potrebujete zmeniť konkrétne nastavenia firmvéru.

Väčšina používateľov by mala používať firmvér **Generic** (predvolene vybratý).

#### Firmware settings {/* #firmware-settings */}
Táto možnosť je dostupná iba s firmvérom **Custom** (v súčasnosti podporovaným iba pre MAG 250).
Pomocou nej nastavíte konkrétne nastavenia firmvéru, napríklad verziu alebo vlastný reťazec User Agent.

#### User Agent {/* #user-agent */}
Reťazec User Agent webového prehliadača aplikácie.

#### Screen resolution {/* #screen-resolution */}
Rozlíšenie obrazovky, ktoré sa má emulovať; nemení skutočné rozlíšenie displeja.
Vyberte rozlíšenie podporované portálom, zvyčajne **1280x720**.

#### MAC address {/* #mac-address */}
Adresa MAC emulovaného zariadenia. Môžete použiť adresu MAC skutočného zariadenia MAG 250, ktoré vlastníte,
alebo 12 náhodných hexadecimálnych číslic (0–9, A–F) usporiadaných do dvojíc oddelených dvojbodkami. [^wrong_mac]

Väčšina portálov vyžaduje, aby adresa MAC začínala na 00:1A:79.

[^wrong_mac]: Na niektorých zariadeniach iba s Wi-Fi môže byť vygenerovaná adresa MAC **00:1A:79:00:00:00**.
    Znamená to, že ju aplikácia nedokázala správne zistiť pre obmedzenia systému Android.
    Časť **00:00:00** nahraďte náhodnými hexadecimálnymi číslicami a ponechajte dvojbodky medzi dvojicami.

#### Serial number {/* #serial-number */}
Sériové číslo emulovaného zariadenia. Väčšina portálov ho nekontroluje, preto zvyčajne funguje ľubovoľný textový reťazec.

#### Device ID {/* #device-id */}
Nastavenia identifikátora zariadenia.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Vygenerovanie identifikátora zariadenia z jeho adresy MAC. Po zapnutí alebo
vypnutí tejto možnosti stlačte **Reset device ID**, čím sa identifikátor vygeneruje znova.

##### Send Device ID {/* #send-device-id */}
Odoslanie identifikátora zariadenia na požiadanie portálu. Ak je vypnuté, aplikácia odošle prázdny reťazec.

##### Device ID random seed {/* #device-id-random-seed */}
Počiatočná hodnota na generovanie identifikátora zariadenia. Použite rovnakú počiatočnú hodnotu na všetkých zariadeniach s rovnakou adresou URL portálu a
adresou MAC. Po zmene tejto hodnoty stlačte **Reset device ID**.

##### Device ID value {/* #device-id-value */}
Identifikátor zariadenia. Použite vygenerovanú hodnotu alebo zadajte vlastnú.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Túto možnosť zapnite na úpravu Device ID 2 a podpisu.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Opätovné vygenerovanie **Device ID**, **Device ID 2** a podpisu.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
Adresa IP odosielaná portálu na požiadanie. Je to emulovaná adresa, nie skutočná adresa IP zariadenia.
Väčšina portálov tieto informácie nepoužíva, preto ich zvyčajne netreba meniť.
### Media player settings {/* #media-player-settings */}

Nastavenia prehrávača médií pre tento profil.
#### Media player {/* #media-player */}
Vyberte predvolený prehrávač médií pre tento profil.

| Prehrávač       | Opis                                                                                                                                          | Poznámka                                                 |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo             | [GitHub](https://github.com/google/ExoPlayer)                                                                                                        | Predvolený prehrávač odporúčaný pre väčšinu zariadení |
| VLC             | [Webová stránka](https://www.videolan.org)                                                                                                                 |                                                         |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk             | [GitHub](https://github.com/bilibili/ijkplayer)                                                                                                      | Nepodporuje titulky                               |
| Internal player | Používa prehrávač Androidu. Podporované kodeky závisia od verzie Androidu v zariadení.                                                          | Nepodporuje titulky                               |
| External player | Použite takmer ľubovoľný externý prehrávač. Integrácia s emulátorom nie je dostupná; streamy médií sa otvárajú v inej aplikácii. |                                                         |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
