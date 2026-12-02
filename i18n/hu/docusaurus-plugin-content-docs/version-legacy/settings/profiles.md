---
id: profiles
title: Profilok
sidebar_label: Profilok
---

# STB-profilok {/* #stb-profiles */}

Az **STB-profil** az alkalmazáson belüli beltériegység-emuláció beállításainak gyűjteménye. Első indításkor az alkalmazás létrehoz egy profilt.
Ezt szerkesztheti, vagy további profilokat adhat hozzá, hogy ugyanazon az eszközön különböző portálokat tölthessen be.
Profil létrehozásához koppintson kétszer a képernyőre, hogy megjelenjen a felső vagy oldalsó menü [^1].
Válassza a **Settings**, majd a **Profiles** lehetőséget, ahol profilokat adhat hozzá vagy szerkeszthet.

A StbEmu nem biztosít, tárol vagy indexel médiatartalmakat vagy IPTV-lejátszási listákat.
A felhasználóknak jogosultnak kell lenniük az emulátoron keresztül elért tartalmak használatára.

[^1]: Ha 3D távirányítót vagy egeret használ, mozgassa a mutatót, kattintson a képernyőre, és nyissa meg az alkalmazás felső menüjét.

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
A profil neve. Bármilyen nem üres szöveg lehet.

### Portal settings {/* #portal-settings */}
A portálra vonatkozó beállítások.
##### Portal URL {/* #portal-url */}
A portál URL-je. Egy sémával kell kezdődnie (**http://**, **https://**, **ftp://** stb.).

##### Portal language {/* #portal-language */}
A portál alapértelmezett nyelve, kétbetűs [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) nyelvkóddal megadva.

#### HTTP Proxy settings {/* #http-proxy-settings */}
A HTTP-proxy beállításai.

##### Use HTTP proxy {/* #use-http-proxy */}
Engedélyezze, ha HTTP-proxyt szeretne használni.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Engedélyezze a MAG eszközök belső portáljának használatához.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Az emuláció fő beállításai.

#### STB Model {/* #stb-model */}
Az emulálni kívánt STB-modell.

#### Firmware {/* #firmware */}
Az emulálni kívánt **firmware**; tényleges firmware nem települ. Egyes portálok meghatározott firmware-t igényelnek.
Ilyenkor válassza ki a listából, ha elérhető.
A legtöbb támogatott STB-modellhez csak **Generic** firmware tartozik, amely általában a legújabb verziót jelenti.

Elérhető firmware-lehetőségek:
* Generic: általában a legújabb elérhető firmware.
* Custom (csak MAG 250): testreszabható firmware. Akkor használja, ha bizonyos firmware-beállításokat módosítania kell.

A legtöbb felhasználónak az alapértelmezés szerint kiválasztott **Generic** firmware ajánlott.

#### Firmware settings {/* #firmware-settings */}
Ez a lehetőség csak **Custom** firmware esetén érhető el (jelenleg kizárólag MAG 250-hez támogatott).
Ezzel állíthatja be az egyes firmware-beállításokat, például a verziót vagy egy egyéni User Agent szöveget.

#### User Agent {/* #user-agent */}
Az alkalmazás webböngészőjének User Agent szövege.

#### Screen resolution {/* #screen-resolution */}
Az emulált képernyőfelbontás; nem módosítja a kijelző tényleges felbontását.
Válasszon a portál által támogatott felbontást, általában **1280x720**-at.

#### MAC address {/* #mac-address */}
Az emulált eszköz MAC-címe. Használhatja egy saját, valódi MAG 250 eszköz MAC-címét,
vagy 12 véletlenszerű hexadecimális számjegyet (0–9, A–F), kettősponttal elválasztott párokba rendezve. [^wrong_mac]

A legtöbb portál 00:1A:79 kezdetű MAC-címet igényel.

[^wrong_mac]: Néhány, kizárólag Wi-Fi-kapcsolattal rendelkező eszközön a generált MAC-cím **00:1A:79:00:00:00** lehet.
    Ez azt jelenti, hogy az alkalmazás az Android korlátozásai miatt nem tudta megfelelően felismerni.
    A **00:00:00** részt cserélje véletlenszerű hexadecimális számjegyekre, megtartva a párok közötti kettőspontokat.

#### Serial number {/* #serial-number */}
Az emulált eszköz sorozatszáma. A legtöbb portál nem ellenőrzi, így általában tetszőleges szöveg megfelelő.

#### Device ID {/* #device-id */}
Az eszközazonosító beállításai.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Az eszközazonosító létrehozása az eszköz MAC-címéből. A beállítás engedélyezése vagy
letiltása után nyomja meg a **Reset device ID** gombot az azonosító újragenerálásához.

##### Send Device ID {/* #send-device-id */}
Elküldi az eszközazonosítót, amikor a portál kéri. Letiltva az alkalmazás üres szöveget küld.

##### Device ID random seed {/* #device-id-random-seed */}
Az eszközazonosító generálásának kezdőértéke. Azonos portál-URL-t és MAC-címet használó eszközökön ugyanazt a kezdőértéket használja.
Az érték módosítása után nyomja meg a **Reset device ID** gombot.

##### Device ID value {/* #device-id-value */}
Az eszközazonosító. Használja a generált értéket, vagy adjon meg sajátot.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Engedélyezze a Device ID 2 és az aláírás szerkesztéséhez.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Újragenerálja a **Device ID**, **Device ID 2** és az aláírás értékét.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
A portálnak kérésre elküldött IP-cím. Ez emulált cím, nem az eszköz tényleges IP-címe.
A legtöbb portál nem használja ezt az adatot, ezért általában nem kell módosítani.
### Media player settings {/* #media-player-settings */}

A profil médialejátszójának beállításai.
#### Media player {/* #media-player */}
Válassza ki a profil alapértelmezett médialejátszóját.

| Lejátszó | Leírás | Megjegyzés |
|---|---|---|
| Exo | [GitHub](https://github.com/google/ExoPlayer) | Az alapértelmezett lejátszó, a legtöbb eszközhöz ajánlott |
| VLC | [Webhely](https://www.videolan.org) | |
| MPV | [GitHub](https://github.com/mpv-android/mpv-android) | |
| Ijk | [GitHub](https://github.com/bilibili/ijkplayer) | Nem támogatja a feliratokat |
| Internal player | Az Android lejátszóját használja. A támogatott kodekek az eszköz Android-verziójától függenek. | Nem támogatja a feliratokat |
| External player | Szinte bármilyen külső lejátszó használható. Az emulátorral való integráció nem érhető el; a közvetítések más alkalmazásban nyílnak meg. | |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
