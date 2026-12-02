---
id: profiles
title: Profilet
sidebar_label: Profilet
---

# Profilet STB {/* #stb-profiles */}

Një **profil STB** është një grup opsionesh për emulimin e një dekoderi në aplikacion. Aplikacioni krijon një profil në nisjen e parë.
Mund ta redaktoni ose të shtoni profile të tjera për të ngarkuar portale të ndryshme në të njëjtën pajisje.
Hapni **Settings > Profiles** dhe zgjidhni **Add profile**, ose zgjidhni një profil ekzistues për ta redaktuar.
Përmbledhja i grupon opsionet te **Connection**, **Playback & device** dhe **Manage profile**.
Veprimet e disponueshme varen nga edicioni i aplikacionit dhe kufizimet e profilit. Profili aktiv nuk mund të fshihet;
kaloni në një profil tjetër para se ta fshini. Fshirja kërkon konfirmim.

Redaktimet e tekstit dhe përzgjedhjet kërkojnë konfirmim; çelësat ruhen menjëherë. Shihni [Ruajtja e ndryshimeve](/settings#saving-changes)
për gabimet e vlefshmërisë, redaktimet në konflikt dhe ndryshimet e ruajtura që kërkojnë rifreskim gjatë ekzekutimit.

StbEmu nuk ofron, strehon apo indekson përmbajtje mediatike ose lista luajtjeje IPTV.
Përdoruesit duhet të kenë të drejtë ligjore mbi përmbajtjen që hapin përmes emulatorit.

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
Emri i profilit. Mund të jetë çdo varg teksti që nuk është bosh.

### Portal settings {/* #portal-settings */}
Opsione të veçanta për portalin.
##### Portal URL {/* #portal-url */}
Shkruani një URL absolute **http://** ose **https://**. Mbështeten hostet e rrjetit lokal, localhost, adresat IPv6 dhe emrat ndërkombëtarë të domeneve. URL-të e rrjetit nuk duhet të përmbajnë hapësira.
Për një portal të brendshëm pranohet edhe një shteg absolut i sistemit të skedarëve ose një URL absolute **file://** e mbështetur. Redaktuesi i ridizenjuar nuk pranon URL FTP.

##### Portal language {/* #portal-language */}
Gjuha e parazgjedhur e portalit, e dhënë si kod gjuhe me dy shkronja sipas [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Cilësimet e ndërmjetësit HTTP.

##### Use HTTP proxy {/* #use-http-proxy */}
Aktivizojeni nëse doni të përdorni një ndërmjetës HTTP.

##### Proxy host name {/* #proxy-host-name */}
Hosti i ndërmjetësit jepet veçmas nga porta; hosti i parazgjedhur është 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Parazgjedhja: 3128. Fushat e hostit dhe portës janë të disponueshme vetëm kur aktivizohet **Use HTTP proxy**.

##### Portal is internal {/* #portal-is-internal */}
Aktivizoni këtë opsion për të përdorur një portal të brendshëm për pajisjet MAG. Një URL lokale portali e aktivizon automatikisht dhe e bën çelësin të padisponueshëm. Kalimi në një URL rrjeti e heq cilësimin automatik të portalit të brendshëm.

##### Internal portal URL {/* #internal-portal-url */}
Përdorni fushën **Portal URL** për shtegun lokal ose URL-në e skedarit; nuk ka redaktues të veçantë për URL-në e brendshme.

Për të instaluar një portal, hapni **Settings > Profiles > profili juaj > Portal settings**, përdorni veprimin e instalimit dhe zgjidhni arkivin e tij. Prisni nxjerrjen e skedarëve,
pastaj konfirmoni URL-në lokale të ofruar. Instalimi i skedarëve dhe pranimi i URL-së janë hapa të veçantë.
Përdorni veprimin e heqjes te **Portal settings** për të hequr një portal të brendshëm të instaluar.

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
Konfiguroni versionet e motorit të luajtësit, JavaScript API dhe STB API, si edhe versionin, përshkrimin dhe datën e imazhit.
Aktivizoni përdorimin e User Agent të personalizuar para se të redaktoni vargun përkatës.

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
adresë MAC. Konfirmimi i një vlere fillestare të ndryshuar rigjeneron automatikisht identifikuesit.
Mos shtypni Reset nëse doni ta mbani vlerën fillestare: Reset e fshin atë.

##### Device ID value {/* #device-id-value */}
Identifikuesi i pajisjes. Përdorni vlerën e gjeneruar ose shkruani tuajën.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Aktivizoni këtë opsion për të redaktuar Device ID 2 dhe nënshkrimin.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Pas konfirmimit, vlera fillestare fshihet dhe **Device ID**, **Device ID 2** dhe nënshkrimi rigjenerohen nga vlerat aktuale të profilit. Cilësimet e tjera të profilit ruhen.

Redaktimi manual i **Device ID** ofrohet vetëm kur aktivizohet **Send Device ID** dhe identifikuesit e bazuar në MAC çaktivizohen.
Redaktimi i **Device ID 2** dhe **Signature** kërkon gjithashtu **Custom device ID 2 and signature**.
Vlerat e llogaritura automatikisht mbeten të lexueshme kur redaktimi nuk është i disponueshëm.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Opsionet e pajisjes përfshijnë edhe përputhshmërinë me Ministra dhe ridrejtimin e shfletuesit. Ndryshojini vetëm kur e kërkon portali juaj.

### Media player settings {/* #media-player-settings */}

Cilësimet e luajtësit mediatik për këtë profil.
#### Media player {/* #media-player */}
Zgjidhni luajtësin mediatik të parazgjedhur për këtë profil.

Lista përfshin përzgjedhjen automatike, Exo, luajtësin e brendshëm të Android dhe një luajtës të jashtëm,
si edhe luajtës të tjerë të disponueshëm në variantin tuaj të aplikacionit. Zgjidhni midis opsioneve të shfaqura në aplikacion.
Mbështetja e kodekëve të luajtësit të brendshëm varet nga Android; luajtësit e jashtëm i hapin transmetimet në një aplikacion tjetër.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Aktivizoni UDPXY vetëm pasi të shkruani një URL të vlefshme serveri HTTP/HTTPS.
##### UDPXY server URL {/* #udpxy-server-url */}
Mund të shkruani URL-në ndërsa UDPXY është i çaktivizuar. URL-ja bosh lejohet vetëm kur ai është i çaktivizuar; një URL jo bosh duhet të jetë HTTP/HTTPS e vlefshme.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Zgjidhni protokollin zëvendësues të transmetimit kur UDPXY është i aktivizuar.
### Advanced settings {/* #advanced-settings */}
Opsionet e përputhshmërisë për profilin përfshijnë arna CSS, zbulimin e emulatorit, korrigjime për ngjyrën e sfondit, skedarët lokalë dhe AJAX,
si edhe ngjarjet e kthimit/tasteve për luajtësit e jashtëm. Opsionet e ngjarjeve Back, Exit dhe OK varen nga opsioni i ngjarjes së kthimit në listën e kanaleve.
Ndryshojini vetëm kur kërkohen nga portali juaj ose luajtësi i jashtëm.
