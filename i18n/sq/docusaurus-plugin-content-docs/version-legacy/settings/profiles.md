---
id: profiles
title: Profilet
sidebar_label: Profilet
---

# Profilet STB {/* #stb-profiles */}

Një **profil STB** është një grup opsionesh për emulimin e një dekoderi në aplikacion. Aplikacioni krijon një profil në nisjen e parë.
Mund ta redaktoni ose të shtoni profile të tjera për të ngarkuar portale të ndryshme në të njëjtën pajisje.
Për të krijuar një profil, prekni dy herë ekranin që të shfaqet menyja sipër ose anash [^1].
Zgjidhni **Settings**, pastaj **Profiles**, ku mund të shtoni ose të redaktoni profile.

StbEmu nuk ofron, strehon apo indekson përmbajtje mediatike ose lista luajtjeje IPTV.
Përdoruesit duhet të kenë të drejtë ligjore mbi përmbajtjen që hapin përmes emulatorit.

[^1]: Nëse përdorni një telekomandë 3D ose mi, lëvizni treguesin, klikoni në ekran dhe hapni menynë e aplikacionit sipër.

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
Emri i profilit. Mund të jetë çdo varg teksti që nuk është bosh.

### Portal settings {/* #portal-settings */}
Opsione të veçanta për portalin.
##### Portal URL {/* #portal-url */}
URL-ja e portalit. Duhet të fillojë me një skemë (**http://**, **https://**, **ftp://**, etj.).

##### Portal language {/* #portal-language */}
Gjuha e parazgjedhur e portalit, e dhënë si kod gjuhe me dy shkronja sipas [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Cilësimet e ndërmjetësit HTTP.

##### Use HTTP proxy {/* #use-http-proxy */}
Aktivizojeni nëse doni të përdorni një ndërmjetës HTTP.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Aktivizoni këtë opsion për të përdorur një portal të brendshëm për pajisjet MAG.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Cilësimet kryesore të emulimit.

#### STB Model {/* #stb-model */}
Modeli STB që do të emulohet.

#### Firmware {/* #firmware */}
**Firmware** që do të emulohet; nuk instalohet firmware i vërtetë. Disa portale kërkojnë firmware të caktuar.
Në këtë rast, zgjidheni nga lista nëse është i disponueshëm.
Shumica e modeleve STB të mbështetura ofrojnë vetëm firmware **Generic**, që zakonisht përfaqëson versionin më të ri.

Opsionet e disponueshme të firmware:
* Generic: zakonisht firmware më i ri i disponueshëm.
* Custom (vetëm MAG 250): firmware i personalizueshëm. Përdoreni nëse duhet të ndryshoni cilësime të veçanta të firmware.

Shumica e përdoruesve duhet të përdorin firmware **Generic** (i zgjedhur si parazgjedhje).

#### Firmware settings {/* #firmware-settings */}
Ky opsion ofrohet vetëm me firmware **Custom** (aktualisht i mbështetur vetëm për MAG 250).
Përdoreni për të konfiguruar cilësime të veçanta të firmware, si versioni apo një varg User Agent i personalizuar.

#### User Agent {/* #user-agent */}
Vargu User Agent për shfletuesin e aplikacionit.

#### Screen resolution {/* #screen-resolution */}
Rezolucioni i ekranit që do të emulohet; ky nuk ndryshon rezolucionin real të ekranit.
Zgjidhni një rezolucion që mbështetet nga portali juaj, zakonisht **1280x720**.

#### MAC address {/* #mac-address */}
Adresa MAC e pajisjes së emuluar. Mund të përdorni adresën MAC të një pajisjeje të vërtetë MAG 250 që zotëroni,
ose 12 shifra heksadecimale të rastësishme (0–9, A–F), të grupuara në çifte të ndara me dy pika. [^wrong_mac]

Shumica e portaleve kërkojnë që adresa MAC të fillojë me 00:1A:79.

[^wrong_mac]: Në disa pajisje që kanë vetëm Wi-Fi, adresa MAC e gjeneruar mund të jetë **00:1A:79:00:00:00**.
    Kjo do të thotë se aplikacioni nuk mundi ta zbulonte saktë për shkak të kufizimeve të Android.
    Zëvendësoni pjesën **00:00:00** me shifra heksadecimale të rastësishme, duke ruajtur dy pikat midis çifteve.

#### Serial number {/* #serial-number */}
Numri serial i pajisjes së emuluar. Shumica e portaleve nuk e kontrollojnë, ndaj zakonisht funksionon çdo varg teksti.

#### Device ID {/* #device-id */}
Cilësimet e identifikuesit të pajisjes.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Gjeneroni identifikuesin e pajisjes nga adresa MAC e saj. Shtypni **Reset device ID** pasi të aktivizoni ose
çaktivizoni këtë opsion për ta rigjeneruar identifikuesin.

##### Send Device ID {/* #send-device-id */}
Dërgoni identifikuesin e pajisjes kur e kërkon portali. Nëse çaktivizohet, aplikacioni dërgon një varg bosh.

##### Device ID random seed {/* #device-id-random-seed */}
Vlera fillestare që përdoret për të gjeneruar identifikuesin e pajisjes. Përdorni të njëjtën vlerë në të gjitha pajisjet që përdorin të njëjtën URL portali dhe
adresë MAC. Shtypni **Reset device ID** pasi të ndryshoni këtë vlerë.

##### Device ID value {/* #device-id-value */}
Identifikuesi i pajisjes. Përdorni vlerën e gjeneruar ose shkruani tuajën.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Aktivizoni këtë opsion për të redaktuar Device ID 2 dhe nënshkrimin.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Rigjeneroni **Device ID**, **Device ID 2** dhe nënshkrimin.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
Adresa IP që dërgohet në portal kur kërkohet. Kjo është një adresë e emuluar, jo adresa IP reale e pajisjes.
Shumica e portaleve nuk e përdorin këtë informacion, ndaj zakonisht nuk keni nevojë ta ndryshoni.
### Media player settings {/* #media-player-settings */}

Cilësimet e luajtësit mediatik për këtë profil.
#### Media player {/* #media-player */}
Zgjidhni luajtësin mediatik të parazgjedhur për këtë profil.

| Luajtësi        | Përshkrimi                                                                                                                                          | Komenti                                                 |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo             | [GitHub](https://github.com/google/ExoPlayer)                                                                                                        | Luajtësi i parazgjedhur, i rekomanduar për shumicën e pajisjeve |
| VLC             | [Faqja e internetit](https://www.videolan.org)                                                                                                                 |                                                         |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk             | [GitHub](https://github.com/bilibili/ijkplayer)                                                                                                      | Nuk mbështet titra                               |
| Internal player | Përdor luajtësin e Android. Kodekët e mbështetur varen nga versioni Android i pajisjes suaj.                                                          | Nuk mbështet titra                               |
| External player | Përdorni pothuajse çdo luajtës të jashtëm. Integrimi me emulatorin nuk ofrohet; transmetimet mediatike hapen në një aplikacion tjetër. |                                                         |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
