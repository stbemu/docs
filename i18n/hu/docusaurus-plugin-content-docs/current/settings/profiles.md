---
id: profiles
title: Profilok
sidebar_label: Profilok
---

# STB-profilok {/* #stb-profiles */}

Az **STB-profil** az alkalmazáson belüli beltériegység-emuláció beállításainak gyűjteménye. Első indításkor az alkalmazás létrehoz egy profilt.
Ezt szerkesztheti, vagy további profilokat adhat hozzá, hogy ugyanazon az eszközön különböző portálokat tölthessen be.
Nyissa meg a **Settings > Profiles** részt, és válassza az **Add profile** lehetőséget, vagy egy meglévő profilt a szerkesztéshez.
Az áttekintés a **Connection**, **Playback & device** és **Manage profile** csoportokba rendezi a beállításokat.
Az elérhető műveletek az alkalmazás kiadásától és a profil korlátozásaitól függenek. Az aktív profil nem törölhető;
törlés előtt váltson másik profilra. A törléshez megerősítés szükséges.

A szöveges és választásos módosításokat meg kell erősíteni; a kapcsolók azonnal mentődnek. Az érvényesítési hibákról, az ütköző szerkesztésekről és a futás közbeni frissítést igénylő mentett változtatásokról lásd a [Módosítások mentése](/settings#saving-changes) részt.

A StbEmu nem biztosít, tárol vagy indexel médiatartalmakat vagy IPTV-lejátszási listákat.
A felhasználóknak jogosultnak kell lenniük az emulátoron keresztül elért tartalmak használatára.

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
A profil neve. Bármilyen nem üres szöveg lehet.

### Portal settings {/* #portal-settings */}
A portálra vonatkozó beállítások.
##### Portal URL {/* #portal-url */}
Abszolút **http://** vagy **https://** URL-t adjon meg. Helyi hálózati gépnevek, localhost, IPv6-címek és nemzetközi tartománynevek is támogatottak. A hálózati URL nem tartalmazhat szóközt vagy más térközkaraktert.
Belső portál esetén abszolút fájlrendszerútvonal vagy támogatott abszolút **file://** URL is elfogadható. Az áttervezett szerkesztő nem fogad el FTP URL-eket.

##### Portal language {/* #portal-language */}
A portál alapértelmezett nyelve, kétbetűs [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) nyelvkóddal megadva.

#### HTTP Proxy settings {/* #http-proxy-settings */}
A HTTP-proxy beállításai.

##### Use HTTP proxy {/* #use-http-proxy */}
Engedélyezze, ha HTTP-proxyt szeretne használni.

##### Proxy host name {/* #proxy-host-name */}
A proxy gépneve a porttól külön adható meg; az alapértelmezett gépnév 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Alapérték: 3128. A gépnév és a port szerkesztője csak az engedélyezett **Use HTTP proxy** beállítás mellett érhető el.

##### Portal is internal {/* #portal-is-internal */}
Engedélyezze a MAG eszközök belső portáljának használatához. A helyi portál-URL automatikusan engedélyezi, és elérhetetlenné teszi a kapcsolót. Hálózati URL-re váltva megszűnik a belső portál automatikus beállítása.

##### Internal portal URL {/* #internal-portal-url */}
A helyi útvonalat vagy fájl-URL-t a **Portal URL** mezőben adja meg; nincs külön belső-URL-szerkesztő.

Portál telepítéséhez nyissa meg a **Settings > Profiles > a profilja > Portal settings** részt, indítsa el a telepítési műveletet, és válassza ki az archívumát. Várja meg a kibontást,
majd erősítse meg a felajánlott helyi URL-t. A fájlok telepítése és az URL elfogadása külön lépés.
A telepített belső portál eltávolításához használja a **Portal settings** eltávolítási műveletét.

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
Beállíthatja a lejátszómotor, a JavaScript API és az STB API verzióját, valamint a lemezkép verzióját, leírását és dátumát.
Az egyéni User Agent szöveg szerkesztése előtt engedélyezze az egyéni User Agent használatát.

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
A módosított kezdőérték megerősítése automatikusan újragenerálja az azonosítókat.
Ne használja a Reset műveletet, ha meg szeretné tartani a kezdőértéket: a Reset törli azt.

##### Device ID value {/* #device-id-value */}
Az eszközazonosító. Használja a generált értéket, vagy adjon meg sajátot.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Engedélyezze a Device ID 2 és az aláírás szerkesztéséhez.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Megerősítés után törli a kezdőértéket, és a profil aktuális értékeiből újragenerálja a **Device ID**, **Device ID 2** és az aláírás értékét. A többi profilbeállítás megmarad.

A **Device ID** kézi szerkesztése csak engedélyezett **Send Device ID** és letiltott MAC-alapú azonosítók mellett érhető el.
A **Device ID 2** és **Signature** szerkesztéséhez a **Custom device ID 2 and signature** is szükséges.
Az automatikusan származtatott értékek akkor is olvashatók, ha a szerkesztés nem érhető el.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Az eszközbeállítások között a Ministra-kompatibilitás és a böngészőátirányítás is szerepel. Ezeket csak a portál követelményei szerint módosítsa.

### Media player settings {/* #media-player-settings */}

A profil médialejátszójának beállításai.
#### Media player {/* #media-player */}
Válassza ki a profil alapértelmezett médialejátszóját.

A lista tartalmaz automatikus választást, Exo lejátszót, az Android belső lejátszóját és külső lejátszót,
valamint az adott kiadásban elérhető további lejátszókat. Az alkalmazásban megjelenő lehetőségekből válasszon.
A belső lejátszó kodektámogatása az Androidtól függ; a külső lejátszók más alkalmazásban nyitják meg a közvetítéseket.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Az UDPXY-t csak érvényes HTTP/HTTPS szerver-URL megadása után engedélyezze.
##### UDPXY server URL {/* #udpxy-server-url */}
Az URL kikapcsolt UDPXY mellett is megadható. Üres URL csak kikapcsolt állapotban megengedett; a nem üres URL-nek érvényes HTTP/HTTPS címnek kell lennie.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Engedélyezett UDPXY esetén válassza ki a közvetítés protokolljának felülbírálását.
### Advanced settings {/* #advanced-settings */}
A profilhoz tartozó kompatibilitási beállítások CSS-javításokat, emulátorfelismerést, háttérszín-, helyifájl- és AJAX-javításokat,
valamint külső lejátszók visszatérési és gombeseményeit tartalmazzák. A Back, Exit és OK események beállításai a csatornalistához való visszatérés eseményének beállításától függenek.
Ezeket csak akkor módosítsa, ha a portál vagy a külső lejátszó megköveteli.
