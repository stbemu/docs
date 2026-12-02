---
id: profiles
title: Profily
sidebar_label: Profily
---

# Profily STB {/* #stb-profiles */}

**Profil STB** je súbor možností na emuláciu set-top boxu v aplikácii. Pri prvom spustení aplikácia vytvorí jeden profil.
Môžete ho upraviť alebo pridať ďalšie profily a načítavať tak rôzne portály na tom istom zariadení.
Otvorte **Settings > Profiles** a vyberte **Add profile** alebo vyberte existujúci profil, ktorý chcete upraviť.
Prehľad zoskupuje možnosti do častí **Connection**, **Playback & device** a **Manage profile**.
Dostupné akcie závisia od vydania aplikácie a obmedzení profilu. Aktívny profil nemožno odstrániť;
pred odstránením prepnite na iný profil. Odstránenie vyžaduje potvrdenie.

Úpravy textu a výberov vyžadujú potvrdenie; prepínače sa ukladajú okamžite. V časti [Ukladanie zmien](/settings#saving-changes) nájdete informácie
o chybách overenia vstupu, konfliktných úpravách a uložených zmenách vyžadujúcich obnovenie spustenej aplikácie.

StbEmu neposkytuje, nehostuje ani neindexuje žiadne médiá ani zoznamy IPTV.
Používatelia musia mať zákonné právo pristupovať k obsahu prostredníctvom emulátora.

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
Názov profilu. Môže to byť ľubovoľný neprázdny reťazec.

### Portal settings {/* #portal-settings */}
Možnosti konkrétneho portálu.
##### Portal URL {/* #portal-url */}
Zadajte absolútnu adresu URL so schémou **http://** alebo **https://**. Podporujú sa hostitelia v miestnej sieti, localhost, adresy IPv6 a medzinárodné názvy domén. Sieťové adresy URL nesmú obsahovať biele znaky.
Pre interný portál je prijateľná aj absolútna cesta v súborovom systéme alebo podporovaná absolútna adresa URL **file://**. Prepracovaný editor neprijíma adresy URL FTP.

##### Portal language {/* #portal-language */}
Predvolený jazyk portálu zadaný dvojpísmenovým kódom jazyka [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Nastavenia HTTP proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Zapnite, ak chcete používať HTTP proxy.

##### Proxy host name {/* #proxy-host-name */}
Hostiteľ proxy sa zadáva oddelene od portu; predvolený hostiteľ je 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Predvolené: 3128. Editory hostiteľa a portu sú dostupné iba pri zapnutej možnosti **Use HTTP proxy**.

##### Portal is internal {/* #portal-is-internal */}
Túto možnosť zapnite na používanie interného portálu pre zariadenia MAG. Miestna adresa URL portálu ju zapne automaticky a prepínač sa stane nedostupným. Zmena na sieťovú adresu URL zruší automatické nastavenie interného portálu.

##### Internal portal URL {/* #internal-portal-url */}
Do poľa **Portal URL** zadajte miestnu cestu alebo adresu URL súboru; samostatný editor internej adresy URL neexistuje.

Na inštaláciu portálu otvorte **Settings > Profiles > váš profil > Portal settings**, použite akciu inštalácie a vyberte jeho archív. Počkajte na rozbalenie
a potom potvrďte ponúknutú miestnu adresu URL. Inštalácia súborov a prijatie adresy URL sú samostatné kroky.
Nainštalovaný interný portál odstránite akciou odstránenia v časti **Portal settings**.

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
Nastavte verzie prehrávacieho jadra, JavaScript API a STB API, ako aj verziu obrazu, opis a dátum.
Pred úpravou vlastného reťazca User Agent zapnite používanie vlastného User Agent.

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
adresou MAC. Potvrdením zmenenej počiatočnej hodnoty sa identifikátory automaticky vygenerujú znova.
Ak chcete zachovať počiatočnú hodnotu, nestláčajte Reset: Reset ju vymaže.

##### Device ID value {/* #device-id-value */}
Identifikátor zariadenia. Použite vygenerovanú hodnotu alebo zadajte vlastnú.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Túto možnosť zapnite na úpravu Device ID 2 a podpisu.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Po potvrdení sa vymaže počiatočná hodnota a z aktuálnych hodnôt profilu sa znova vygenerujú **Device ID**, **Device ID 2** a podpis. Ostatné nastavenia profilu sa zachovajú.

Ručná úprava **Device ID** je dostupná iba pri zapnutej možnosti **Send Device ID** a vypnutých identifikátoroch odvodených od adresy MAC.
Úprava **Device ID 2** a **Signature** vyžaduje aj **Custom device ID 2 and signature**.
Automaticky odvodené hodnoty zostávajú čitateľné, aj keď ich nemožno upravovať.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Možnosti zariadenia zahŕňajú aj kompatibilitu so systémom Ministra a presmerovanie prehliadača. Meňte ich iba podľa požiadaviek portálu.

### Media player settings {/* #media-player-settings */}

Nastavenia prehrávača médií pre tento profil.
#### Media player {/* #media-player */}
Vyberte predvolený prehrávač médií pre tento profil.

Zoznam zahŕňa automatický výber, Exo, interný prehrávač Androidu a externý prehrávač,
ako aj ďalšie prehrávače dostupné vo vašej zostave. Vyberte z možností zobrazených v aplikácii.
Podpora kodekov interného prehrávača závisí od Androidu; externé prehrávače otvárajú streamy v inej aplikácii.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
UDPXY zapnite až po zadaní platnej adresy URL servera HTTP/HTTPS.
##### UDPXY server URL {/* #udpxy-server-url */}
Adresu URL môžete zadať pri vypnutom UDPXY. Prázdna adresa URL je povolená iba pri jeho vypnutí; neprázdna adresa musí byť platná adresa HTTP/HTTPS.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Pri zapnutom UDPXY vyberte nahradenie protokolu streamu.
### Advanced settings {/* #advanced-settings */}
Možnosti kompatibility konkrétneho profilu zahŕňajú opravy CSS, detekciu emulátora, opravy farby pozadia, miestnych súborov a AJAX
a udalosti návratu a tlačidiel pre externé prehrávače. Možnosti udalostí Back, Exit a OK závisia od možnosti udalosti návratu do zoznamu kanálov.
Meňte ich iba vtedy, ak to vyžaduje portál alebo externý prehrávač.
