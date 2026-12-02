---
id: profiles
title: Profiluri
sidebar_label: Profiluri
---

# Profiluri STB {/* #stb-profiles */}

Un **profil STB** este un set de opțiuni pentru emularea unui decodor în aplicație. Aplicația creează un profil la prima pornire.
Îl puteți edita sau puteți adăuga profiluri pentru a încărca portaluri diferite pe același dispozitiv.
Deschideți **Settings > Profiles** și alegeți **Add profile** sau selectați un profil existent pentru a-l edita.
Prezentarea generală grupează opțiunile în **Connection**, **Playback & device** și **Manage profile**.
Acțiunile disponibile depind de ediția aplicației și de restricțiile profilului. Profilul activ nu poate fi șters;
comutați la alt profil înainte de a-l șterge. Ștergerea necesită confirmare.

Modificările textului și ale selecțiilor necesită confirmare; comutatoarele se salvează imediat. Consultați [Salvarea modificărilor](/settings#saving-changes)
pentru erori de validare, modificări în conflict și modificări salvate care necesită reîncărcarea în timpul execuției.

StbEmu nu furnizează, nu găzduiește și nu indexează conținut media sau liste de redare IPTV.
Utilizatorii trebuie să aibă dreptul legal de a accesa conținutul prin emulator.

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
Numele profilului. Poate fi orice șir de text care nu este gol.

### Portal settings {/* #portal-settings */}
Opțiuni specifice portalului.
##### Portal URL {/* #portal-url */}
Introduceți o adresă URL absolută **http://** sau **https://**. Sunt acceptate gazdele din rețeaua locală, localhost, adresele IPv6 și numele de domenii internaționale. Adresele URL de rețea nu trebuie să conțină spații.
Pentru un portal intern, este acceptată și o cale absolută din sistemul de fișiere sau o adresă URL absolută **file://** compatibilă. Editorul reproiectat nu acceptă adrese URL FTP.

##### Portal language {/* #portal-language */}
Limba implicită a portalului, specificată printr-un cod de limbă din două litere [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Setările proxy-ului HTTP.

##### Use HTTP proxy {/* #use-http-proxy */}
Activați dacă doriți să utilizați un proxy HTTP.

##### Proxy host name {/* #proxy-host-name */}
Gazda proxy-ului se introduce separat de port; gazda implicită este 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Implicit: 3128. Editoarele gazdei și portului sunt disponibile numai când **Use HTTP proxy** este activat.

##### Portal is internal {/* #portal-is-internal */}
Activați opțiunea pentru a utiliza un portal intern pentru dispozitive MAG. O adresă URL locală activează opțiunea automat și face comutatorul indisponibil. Trecerea la o adresă URL de rețea elimină setarea automată de portal intern.

##### Internal portal URL {/* #internal-portal-url */}
Utilizați câmpul **Portal URL** pentru calea locală sau adresa URL a fișierului; nu există un editor separat pentru adresa URL internă.

Pentru a instala un portal, deschideți **Settings > Profiles > profilul dvs. > Portal settings**, utilizați acțiunea de instalare și selectați arhiva. Așteptați extragerea,
apoi confirmați adresa URL locală propusă. Instalarea fișierelor și acceptarea adresei URL sunt pași separați.
Utilizați acțiunea de eliminare din **Portal settings** pentru a elimina un portal intern instalat.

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
Configurați versiunile motorului de redare, JavaScript API și STB API, precum și versiunea, descrierea și data imaginii.
Activați utilizarea unui User Agent personalizat înainte de a edita șirul acestuia.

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
Valoarea inițială folosită la generarea identificatorului dispozitivului. Utilizați aceeași valoare pe toate dispozitivele care folosesc aceeași adresă URL a portalului și
aceeași adresă MAC. Confirmarea unei valori modificate regenerează automat identificatorii.
Nu apăsați Reset dacă doriți să păstrați această valoare: Reset o șterge.

##### Device ID value {/* #device-id-value */}
Identificatorul dispozitivului. Utilizați valoarea generată sau introduceți una proprie.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Activați această opțiune pentru a edita Device ID 2 și semnătura.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
După confirmare, șterge valoarea inițială și regenerează **Device ID**, **Device ID 2** și semnătura din valorile curente ale profilului. Celelalte setări ale profilului sunt păstrate.

Editarea manuală a **Device ID** este disponibilă numai când **Send Device ID** este activat și identificatorii bazați pe MAC sunt dezactivați.
Editarea **Device ID 2** și **Signature** necesită și **Custom device ID 2 and signature**.
Valorile derivate automat rămân lizibile când editarea nu este disponibilă.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Opțiunile dispozitivului includ și compatibilitatea Ministra și redirecționarea browserului. Modificați-le numai dacă portalul necesită acest lucru.

### Media player settings {/* #media-player-settings */}

Setările playerului media pentru acest profil.
#### Media player {/* #media-player */}
Selectați playerul media implicit pentru acest profil.

Lista include selecția automată, Exo, playerul intern Android și un player extern,
precum și orice playere suplimentare disponibile în varianta dvs. Alegeți dintre opțiunile afișate în aplicație.
Codecurile acceptate de playerul intern depind de Android; playerele externe deschid fluxurile în altă aplicație.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Activați UDPXY numai după introducerea unei adrese URL valide de server HTTP/HTTPS.
##### UDPXY server URL {/* #udpxy-server-url */}
Puteți introduce adresa URL când UDPXY este dezactivat. O adresă goală este permisă numai când este dezactivat; o adresă completată trebuie să fie HTTP/HTTPS validă.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Alegeți protocolul care va înlocui protocolul fluxului când UDPXY este activat.
### Advanced settings {/* #advanced-settings */}
Opțiunile de compatibilitate specifice profilului includ corecții CSS, detectarea emulatorului, corecții pentru culoarea fundalului, fișiere locale și AJAX,
precum și evenimente de revenire/taste pentru playere externe. Opțiunile evenimentelor Back, Exit și OK depind de opțiunea evenimentului de revenire la lista de canale.
Modificați-le numai dacă portalul sau playerul extern necesită acest lucru.
