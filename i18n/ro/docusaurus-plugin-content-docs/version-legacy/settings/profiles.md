---
id: profiles
title: Profiluri
sidebar_label: Profiluri
---

# Profiluri STB {/* #stb-profiles */}

Un **profil STB** este un set de opțiuni pentru emularea unui decodor în aplicație. Aplicația creează un profil la prima pornire.
Îl puteți edita sau puteți adăuga profiluri pentru a încărca portaluri diferite pe același dispozitiv.
Pentru a crea un profil, atingeți de două ori ecranul pentru a afișa meniul din partea de sus sau laterală [^1].
Selectați **Settings**, apoi **Profiles**, unde puteți adăuga sau edita profiluri.

StbEmu nu furnizează, nu găzduiește și nu indexează conținut media sau liste de redare IPTV.
Utilizatorii trebuie să aibă dreptul legal de a accesa conținutul prin emulator.

[^1]: Dacă utilizați o telecomandă 3D sau un mouse, deplasați cursorul, faceți clic pe ecran și deschideți meniul aplicației din partea de sus.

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
Numele profilului. Poate fi orice șir de text care nu este gol.

### Portal settings {/* #portal-settings */}
Opțiuni specifice portalului.
##### Portal URL {/* #portal-url */}
Adresa URL a portalului. Trebuie să înceapă cu o schemă (**http://**, **https://**, **ftp://** etc.).

##### Portal language {/* #portal-language */}
Limba implicită a portalului, specificată printr-un cod de limbă din două litere [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Setările proxy-ului HTTP.

##### Use HTTP proxy {/* #use-http-proxy */}
Activați dacă doriți să utilizați un proxy HTTP.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Activați această opțiune pentru a utiliza un portal intern pentru dispozitive MAG.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Setările principale de emulare.

#### STB Model {/* #stb-model */}
Modelul STB de emulat.

#### Firmware {/* #firmware */}
**Firmware-ul** de emulat; nu se instalează firmware real. Unele portaluri necesită un anumit firmware.
În acest caz, selectați-l din listă dacă este disponibil.
Majoritatea modelelor STB acceptate oferă doar firmware **Generic**, care reprezintă de obicei cea mai recentă versiune.

Opțiuni firmware disponibile:
* Generic: de obicei cel mai recent firmware disponibil.
* Custom (numai MAG 250): firmware personalizabil. Utilizați-l dacă trebuie să modificați anumite setări ale firmware-ului.

Majoritatea utilizatorilor ar trebui să folosească firmware-ul **Generic** (selectat implicit).

#### Firmware settings {/* #firmware-settings */}
Această opțiune este disponibilă numai cu firmware-ul **Custom** (acceptat în prezent numai pentru MAG 250).
Utilizați opțiunea pentru a configura setări specifice ale firmware-ului, precum versiunea sau un șir User Agent personalizat.

#### User Agent {/* #user-agent */}
Șirul User Agent pentru browserul web al aplicației.

#### Screen resolution {/* #screen-resolution */}
Rezoluția ecranului de emulat; aceasta nu schimbă rezoluția reală a ecranului.
Alegeți o rezoluție acceptată de portal, de obicei **1280x720**.

#### MAC address {/* #mac-address */}
Adresa MAC a dispozitivului emulat. Puteți utiliza adresa MAC a unui dispozitiv MAG 250 real pe care îl dețineți
sau 12 cifre hexazecimale aleatorii (0–9, A–F), grupate în perechi separate prin două puncte. [^wrong_mac]

Majoritatea portalurilor necesită ca adresa MAC să înceapă cu 00:1A:79.

[^wrong_mac]: Pe unele dispozitive exclusiv Wi-Fi, adresa MAC generată poate fi **00:1A:79:00:00:00**.
    Aceasta înseamnă că aplicația nu a putut să o detecteze corect din cauza restricțiilor Android.
    Înlocuiți partea **00:00:00** cu cifre hexazecimale aleatorii, păstrând separatorii dintre perechi.

#### Serial number {/* #serial-number */}
Numărul de serie al dispozitivului emulat. Majoritatea portalurilor nu îl verifică, așa că de obicei funcționează orice șir de text.

#### Device ID {/* #device-id */}
Setările identificatorului dispozitivului.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Generați identificatorul dispozitivului din adresa MAC. Apăsați **Reset device ID** după activarea sau
dezactivarea acestei opțiuni pentru a regenera identificatorul.

##### Send Device ID {/* #send-device-id */}
Trimiteți identificatorul dispozitivului când un portal îl solicită. Dacă opțiunea este dezactivată, aplicația trimite un șir gol.

##### Device ID random seed {/* #device-id-random-seed */}
Valoarea inițială folosită pentru a genera identificatorul dispozitivului. Utilizați aceeași valoare pe toate dispozitivele care folosesc aceeași adresă URL a portalului și
aceeași adresă MAC. Apăsați **Reset device ID** după modificarea acestei valori.

##### Device ID value {/* #device-id-value */}
Identificatorul dispozitivului. Utilizați valoarea generată sau introduceți una proprie.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Activați această opțiune pentru a edita Device ID 2 și semnătura.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Regenerați **Device ID**, **Device ID 2** și semnătura.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
Adresa IP trimisă unui portal la cerere. Este o adresă emulată, nu adresa IP reală a dispozitivului.
Majoritatea portalurilor nu folosesc această informație, așa că de obicei nu trebuie să o modificați.
### Media player settings {/* #media-player-settings */}

Setările playerului media pentru acest profil.
#### Media player {/* #media-player */}
Selectați playerul media implicit pentru acest profil.

| Player          | Descriere                                                                                                                                          | Observații                                                 |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo             | [GitHub](https://github.com/google/ExoPlayer)                                                                                                        | Playerul implicit, recomandat pentru majoritatea dispozitivelor |
| VLC             | [Site web](https://www.videolan.org)                                                                                                                 |                                                         |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk             | [GitHub](https://github.com/bilibili/ijkplayer)                                                                                                      | Nu acceptă subtitrări                               |
| Internal player | Utilizează playerul Android. Codecurile acceptate depind de versiunea Android a dispozitivului.                                                          | Nu acceptă subtitrări                               |
| External player | Utilizați aproape orice player extern. Integrarea cu emulatorul nu este disponibilă; fluxurile media se deschid în altă aplicație. |                                                         |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
