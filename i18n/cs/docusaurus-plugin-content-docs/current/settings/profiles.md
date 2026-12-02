---
id: profiles
title: Profily
sidebar_label: Profily
---

# Profily STB {/* #stb-profiles */}

**Profil STB** je sada možností pro emulaci set-top boxu v aplikaci. Při prvním spuštění aplikace vytvoří jeden profil.
Můžete jej upravit nebo přidat další profily pro načítání různých portálů na stejném zařízení.
Otevřete **Settings > Profiles** a vyberte **Add profile** nebo upravte existující profil.
Přehled seskupuje možnosti do **Connection**, **Playback & device** a **Manage profile**.
Dostupné akce závisí na edici aplikace a omezeních profilu. Aktivní profil nelze smazat;
před jeho smazáním přepněte na jiný profil. Smazání vyžaduje potvrzení.

Textové úpravy a výběr možností vyžadují potvrzení; přepínače se ukládají ihned. Viz [Ukládání změn](/settings#saving-changes)
pro chyby ověření, konflikty úprav a uložené změny vyžadující aktualizaci za běhu.

StbEmu neposkytuje, nehostuje ani neindexuje žádná média ani seznamy IPTV.
Uživatelé musí mít zákonné právo na obsah, k němuž prostřednictvím emulátoru přistupují.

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
Název profilu. Může to být libovolný neprázdný řetězec.

### Portal settings {/* #portal-settings */}
Možnosti specifické pro portál.
##### Portal URL {/* #portal-url */}
Zadejte absolutní URL **http://** nebo **https://**. Podporováni jsou hostitelé místní sítě, localhost, adresy IPv6 a mezinárodní doménová jména. Síťové URL nesmějí obsahovat bílé znaky.
Pro interní portál lze použít také absolutní cestu v souborovém systému nebo podporovanou absolutní URL **file://**. Přepracovaný editor nepřijímá URL FTP.

##### Portal language {/* #portal-language */}
Výchozí jazyk portálu zadaný jako dvoupísmenný kód jazyka [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Nastavení HTTP proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Zapněte, pokud chcete použít HTTP proxy.

##### Proxy host name {/* #proxy-host-name */}
Hostitel proxy se zadává odděleně od portu; výchozí hostitel je 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Výchozí hodnota: 3128. Editory hostitele a portu jsou dostupné pouze při zapnuté možnosti **Use HTTP proxy**.

##### Portal is internal {/* #portal-is-internal */}
Zapněte tuto možnost pro použití interního portálu zařízení MAG. Místní URL portálu ji zapne automaticky a přepínač se stane nedostupným. Změna na síťovou URL zruší automatické nastavení interního portálu.

##### Internal portal URL {/* #internal-portal-url */}
Pro místní cestu nebo URL souboru použijte pole **Portal URL**; samostatný editor interní URL neexistuje.

Chcete-li nainstalovat portál, otevřete **Settings > Profiles > váš profil > Portal settings**, použijte akci instalace a vyberte jeho archiv. Počkejte na rozbalení
a potvrďte nabídnutou místní URL. Instalace souborů a přijetí URL jsou samostatné kroky.
K odstranění nainstalovaného interního portálu použijte akci odebrání v **Portal settings**.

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
Nastavte verze přehrávacího jádra, JavaScript API a STB API a také verzi, popis a datum obrazu.
Před úpravou vlastního řetězce User Agent zapněte používání vlastního User Agent.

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
MAC adresou. Potvrzením změněné počáteční hodnoty se identifikátory automaticky vygenerují znovu.
Chcete-li počáteční hodnotu zachovat, nestiskněte Reset: Reset ji vymaže.

##### Device ID value {/* #device-id-value */}
Identifikátor zařízení. Použijte vygenerovanou hodnotu nebo zadejte vlastní.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Zapněte tuto možnost, chcete-li upravovat Device ID 2 a podpis.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Po potvrzení vymazat počáteční hodnotu a znovu vygenerovat **Device ID**, **Device ID 2** a podpis z aktuálních hodnot profilu. Ostatní nastavení profilu se zachovají.

Ruční úprava **Device ID** je dostupná jen při zapnutém **Send Device ID** a vypnutých identifikátorech odvozených z MAC adresy.
Úprava **Device ID 2** a **Signature** navíc vyžaduje **Custom device ID 2 and signature**.
Automaticky odvozené hodnoty zůstávají čitelné i tehdy, když je nelze upravovat.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Možnosti zařízení zahrnují také kompatibilitu s Ministra a přesměrování prohlížeče. Měňte je pouze podle požadavků portálu.

### Media player settings {/* #media-player-settings */}

Nastavení přehrávače pro tento profil.
#### Media player {/* #media-player */}
Vyberte výchozí přehrávač pro tento profil.

Seznam zahrnuje automatický výběr, Exo, interní přehrávač Androidu a externí přehrávač
a další přehrávače dostupné ve vašem sestavení. Vyberte z možností zobrazených v aplikaci.
Podpora kodeků interního přehrávače závisí na Androidu; externí přehrávače otevírají streamy v jiné aplikaci.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
UDPXY zapněte až po zadání platné URL serveru HTTP/HTTPS.
##### UDPXY server URL {/* #udpxy-server-url */}
URL můžete zadat, i když je UDPXY vypnuté. Prázdná URL je povolena pouze při vypnutém UDPXY; neprázdná URL musí být platná HTTP/HTTPS.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Při zapnutém UDPXY vyberte vynucený protokol streamu.
### Advanced settings {/* #advanced-settings */}
Možnosti kompatibility konkrétního profilu zahrnují opravy CSS, detekci emulátoru, opravy barvy pozadí, místních souborů a AJAX
a události návratu a tlačítek pro externí přehrávače. Možnosti událostí Back, Exit a OK závisejí na nastavení události návratu do seznamu kanálů.
Měňte je pouze tehdy, pokud to portál nebo externí přehrávač vyžaduje.
