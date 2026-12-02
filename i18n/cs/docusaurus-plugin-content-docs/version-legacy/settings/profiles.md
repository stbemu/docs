---
id: profiles
title: Profily
sidebar_label: Profily
---

# Profily STB {/* #stb-profiles */}

**Profil STB** je sada možností pro emulaci set-top boxu v aplikaci. Při prvním spuštění aplikace vytvoří jeden profil.
Můžete jej upravit nebo přidat další profily pro načítání různých portálů na stejném zařízení.
Chcete-li vytvořit profil, dvojím klepnutím na obrazovku zobrazte nabídku nahoře nebo po straně [^1].
Vyberte **Settings** a poté **Profiles**, kde můžete přidávat a upravovat profily.

StbEmu neposkytuje, nehostuje ani neindexuje žádná média ani seznamy IPTV.
Uživatelé musí mít zákonné právo na obsah, k němuž prostřednictvím emulátoru přistupují.

[^1]: Používáte-li 3D ovladač nebo myš, pohněte ukazatelem, klikněte na obrazovku a otevřete nabídku aplikace nahoře.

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
Název profilu. Může to být libovolný neprázdný řetězec.

### Portal settings {/* #portal-settings */}
Možnosti specifické pro portál.
##### Portal URL {/* #portal-url */}
URL portálu. Musí začínat schématem (**http://**, **https://**, **ftp://** atd.).

##### Portal language {/* #portal-language */}
Výchozí jazyk portálu zadaný jako dvoupísmenný kód jazyka [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Nastavení HTTP proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Zapněte, pokud chcete použít HTTP proxy.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Zapněte tuto možnost pro použití interního portálu zařízení MAG.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Hlavní nastavení emulace.

#### STB Model {/* #stb-model */}
Model STB, který se má emulovat.

#### Firmware {/* #firmware */}
Emulovaný **firmware**; žádný skutečný firmware se neinstaluje. Některé portály vyžadují konkrétní firmware.
V takovém případě jej vyberte ze seznamu, pokud je dostupný.
Většina podporovaných modelů STB nabízí pouze firmware **Generic**, který obvykle představuje nejnovější verzi.

Dostupné možnosti firmwaru:
* Generic: obvykle nejnovější dostupný firmware.
* Custom (pouze MAG 250): přizpůsobitelný firmware. Použijte jej, pokud potřebujete změnit konkrétní nastavení firmwaru.

Většina uživatelů by měla používat firmware **Generic** (výchozí volba).

#### Firmware settings {/* #firmware-settings */}
Tato možnost je dostupná pouze s firmwarem **Custom** (nyní podporovaným jen pro MAG 250).
Slouží k úpravě konkrétních nastavení firmwaru, například verze nebo vlastního řetězce User Agent.

#### User Agent {/* #user-agent */}
Řetězec User Agent webového prohlížeče aplikace.

#### Screen resolution {/* #screen-resolution */}
Emulované rozlišení obrazovky; nemění skutečné rozlišení displeje.
Vyberte rozlišení podporované vaším portálem, obvykle **1280x720**.

#### MAC address {/* #mac-address */}
MAC adresa emulovaného zařízení. Můžete použít MAC adresu skutečného zařízení MAG 250, které vlastníte,
nebo 12 náhodných šestnáctkových číslic (0–9, A–F) seskupených do dvojic oddělených dvojtečkami. [^wrong_mac]

Většina portálů vyžaduje MAC adresu začínající 00:1A:79.

[^wrong_mac]: Na některých zařízeních pouze s Wi-Fi může být vygenerovaná MAC adresa **00:1A:79:00:00:00**.
    To znamená, že ji aplikace kvůli omezením Androidu nedokázala správně zjistit.
    Část **00:00:00** nahraďte náhodnými šestnáctkovými číslicemi a zachovejte dvojtečky mezi dvojicemi.

#### Serial number {/* #serial-number */}
Sériové číslo emulovaného zařízení. Většina portálů jej nekontroluje, takže obvykle funguje libovolný textový řetězec.

#### Device ID {/* #device-id */}
Nastavení identifikátoru zařízení.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Vygenerovat identifikátor zařízení z jeho MAC adresy. Po zapnutí nebo
vypnutí této možnosti stiskněte **Reset device ID**, aby se identifikátor znovu vygeneroval.

##### Send Device ID {/* #send-device-id */}
Odesílat identifikátor zařízení, když jej portál požaduje. Je-li vypnuto, aplikace odešle prázdný řetězec.

##### Device ID random seed {/* #device-id-random-seed */}
Počáteční hodnota pro generování identifikátoru zařízení. Použijte stejnou hodnotu na všech zařízeních se stejnou URL portálu a
MAC adresou. Po změně této hodnoty stiskněte **Reset device ID**.

##### Device ID value {/* #device-id-value */}
Identifikátor zařízení. Použijte vygenerovanou hodnotu nebo zadejte vlastní.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Zapněte tuto možnost, chcete-li upravovat Device ID 2 a podpis.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Znovu vygenerovat **Device ID**, **Device ID 2** a podpis.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
IP adresa odesílaná portálu na vyžádání. Jde o emulovanou adresu, nikoli skutečnou IP adresu zařízení.
Většina portálů tento údaj nepoužívá, takže jej obvykle nemusíte měnit.
### Media player settings {/* #media-player-settings */}

Nastavení přehrávače pro tento profil.
#### Media player {/* #media-player */}
Vyberte výchozí přehrávač pro tento profil.

| Přehrávač | Popis | Poznámka |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo             | [GitHub](https://github.com/google/ExoPlayer)                                                                                                        | Výchozí přehrávač doporučený pro většinu zařízení |
| VLC             | [Web](https://www.videolan.org)                                                                                                                 |                                                         |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk             | [GitHub](https://github.com/bilibili/ijkplayer)                                                                                                      | Nepodporuje titulky                               |
| Internal player | Používá přehrávač Androidu. Podporované kodeky závisejí na verzi Androidu v zařízení.                                                          | Nepodporuje titulky                               |
| External player | Lze použít téměř jakýkoli externí přehrávač. Integrace s emulátorem není dostupná; streamy se otevírají v jiné aplikaci. |                                                         |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
