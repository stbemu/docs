---
id: profiles
title: Profiler
sidebar_label: Profiler
---

# STB-profiler {/* #stb-profiles */}

En **STB-profil** er et sæt indstillinger til emulering af en set-top-boks i appen. Appen opretter én profil ved første start.
Du kan redigere den eller tilføje flere profiler for at indlæse forskellige portaler på samme enhed.
Opret en profil ved at trykke to gange på skærmen for at vise menuen øverst eller i siden [^1].
Vælg **Settings** og derefter **Profiles**, hvor du kan tilføje eller redigere profiler.

StbEmu leverer, hoster eller indekserer ikke medier eller IPTV-afspilningslister.
Brugere skal have lovlig ret til det indhold, de tilgår via emulatoren.

[^1]: Bruger du en 3D-fjernbetjening eller mus, skal du flytte markøren, klikke på skærmen og åbne appmenuen øverst.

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
Profilens navn. Det kan være enhver tekststreng, som ikke er tom.

### Portal settings {/* #portal-settings */}
Indstillinger, der gælder for portalen.
##### Portal URL {/* #portal-url */}
Portalens adresse. Den skal begynde med en protokol (**http://**, **https://**, **ftp://** osv.).

##### Portal language {/* #portal-language */}
Portalens standardsprog, angivet som en sprogkode på to bogstaver efter [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Indstillinger for HTTP-proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Aktivér, hvis du vil bruge en HTTP-proxy.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Aktivér for at bruge en intern portal til MAG-enheder.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
De vigtigste emuleringsindstillinger.

#### STB Model {/* #stb-model */}
STB-modellen, der skal emuleres.

#### Firmware {/* #firmware */}
Den **firmware**, der skal emuleres; der installeres ingen egentlig firmware. Nogle portaler kræver bestemt firmware.
Vælg den i så fald på listen, hvis den findes.
De fleste understøttede STB-modeller tilbyder kun **Generic**-firmware, som normalt svarer til den nyeste version.

Tilgængelige firmwarevalg:
* Generic: normalt den nyeste tilgængelige firmware.
* Custom (kun MAG 250): firmware, der kan tilpasses. Brug den, hvis bestemte firmwareindstillinger skal ændres.

De fleste brugere bør vælge **Generic**-firmware (valgt som standard).

#### Firmware settings {/* #firmware-settings */}
Denne indstilling findes kun med **Custom**-firmware (understøttes i øjeblikket kun til MAG 250).
Brug den til særlige firmwareindstillinger, f.eks. versionen eller en brugerdefineret User Agent-streng.

#### User Agent {/* #user-agent */}
User Agent-strengen til appens webbrowser.

#### Screen resolution {/* #screen-resolution */}
Den skærmopløsning, der emuleres; den ændrer ikke skærmens faktiske opløsning.
Vælg en opløsning, som portalen understøtter, normalt **1280x720**.

#### MAC address {/* #mac-address */}
Den emulerede enheds MAC-adresse. Du kan bruge MAC-adressen på en rigtig MAG 250-enhed, du ejer,
eller 12 tilfældige hexadecimale cifre (0–9, A–F), i par adskilt af kolon. [^wrong_mac]

De fleste portaler kræver, at MAC-adressen begynder med 00:1A:79.

[^wrong_mac]: På visse enheder, der kun har Wi-Fi, kan den genererede MAC-adresse være **00:1A:79:00:00:00**.
    Det betyder, at appen ikke kunne registrere adressen korrekt på grund af Androids begrænsninger.
    Udskift delen **00:00:00** med tilfældige hexadecimale cifre, og behold kolon mellem parrene.

#### Serial number {/* #serial-number */}
Den emulerede enheds serienummer. De fleste portaler kontrollerer det ikke, så enhver tekststreng virker normalt.

#### Device ID {/* #device-id */}
Indstillinger for enheds-id.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Generér enheds-id ud fra enhedens MAC-adresse. Tryk på **Reset device ID**, efter du har aktiveret eller
deaktiveret indstillingen, for at generere id'et igen.

##### Send Device ID {/* #send-device-id */}
Send enheds-id, når en portal beder om det. Hvis indstillingen er slået fra, sender appen en tom streng.

##### Device ID random seed {/* #device-id-random-seed */}
Startværdien til generering af enheds-id. Brug samme startværdi på alle enheder med samme portaladresse og
MAC-adresse. Tryk på **Reset device ID**, efter du har ændret værdien.

##### Device ID value {/* #device-id-value */}
Enheds-id'et. Brug den genererede værdi, eller indtast din egen.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Aktivér for at redigere Device ID 2 og signaturen.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Generér **Device ID**, **Device ID 2** og signaturen igen.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
IP-adressen, der sendes til en portal på anmodning. Det er en emuleret adresse, ikke enhedens faktiske IP-adresse.
De fleste portaler bruger ikke oplysningerne, så det er normalt ikke nødvendigt at ændre dem.
### Media player settings {/* #media-player-settings */}

Medieafspillerindstillinger for denne profil.
#### Media player {/* #media-player */}
Vælg profilens standardmedieafspiller.

| Afspiller | Beskrivelse | Bemærkning |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo | [GitHub](https://github.com/google/ExoPlayer) | Standardafspilleren, anbefales til de fleste enheder |
| VLC | [Websted](https://www.videolan.org) | |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk | [GitHub](https://github.com/bilibili/ijkplayer) | Understøtter ikke undertekster |
| Internal player | Bruger Androids afspiller. Codec-understøttelse afhænger af enhedens Android-version. | Understøtter ikke undertekster |
| External player | Brug næsten enhver ekstern afspiller. Integration med emulatoren findes ikke; streams åbnes i en anden app. | |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
