---
id: profiles
title: Profiler
sidebar_label: Profiler
---

# STB-profiler {/* #stb-profiles */}

En **STB-profil** er et sæt indstillinger til emulering af en set-top-boks i appen. Appen opretter én profil ved første start.
Du kan redigere den eller tilføje flere profiler for at indlæse forskellige portaler på samme enhed.
Åbn **Settings > Profiles**, og vælg **Add profile**, eller vælg en eksisterende profil for at redigere den.
Oversigten grupperer indstillinger under **Connection**, **Playback & device** og **Manage profile**.
Tilgængelige handlinger afhænger af appudgaven og profilens begrænsninger. Den aktive profil kan ikke slettes;
skift til en anden profil, før du sletter den. Sletning kræver bekræftelse.

Tekst- og valgredigeringer kræver bekræftelse; ændringer af til/fra-indstillinger gemmes straks. Se [Lagring af ændringer](/settings#saving-changes)
ved valideringsfejl, modstridende ændringer og gemte ændringer, der kræver opdatering under kørsel.

StbEmu leverer, hoster eller indekserer ikke medier eller IPTV-afspilningslister.
Brugere skal have lovlig ret til det indhold, de tilgår via emulatoren.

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
Profilens navn. Det kan være enhver tekststreng, som ikke er tom.

### Portal settings {/* #portal-settings */}
Indstillinger, der gælder for portalen.
##### Portal URL {/* #portal-url */}
Indtast en absolut **http://**- eller **https://**-adresse. Lokale værter, localhost, IPv6-adresser og internationale domænenavne understøttes. Netværksadresser må ikke indeholde blanktegn.
For en intern portal accepteres også en absolut filsti eller en understøttet absolut **file://**-adresse. Den nye editor accepterer ikke FTP-adresser.

##### Portal language {/* #portal-language */}
Portalens standardsprog, angivet som en sprogkode på to bogstaver efter [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1).

#### HTTP Proxy settings {/* #http-proxy-settings */}
Indstillinger for HTTP-proxy.

##### Use HTTP proxy {/* #use-http-proxy */}
Aktivér, hvis du vil bruge en HTTP-proxy.

##### Proxy host name {/* #proxy-host-name */}
Proxyværten angives adskilt fra porten; standardværten er 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Standard: 3128. Værts- og portfelterne er kun tilgængelige, når **Use HTTP proxy** er aktiveret.

##### Portal is internal {/* #portal-is-internal */}
Aktivér for at bruge en intern portal til MAG-enheder. En lokal portaladresse aktiverer dette automatisk og gør til/fra-indstillingen utilgængelig. Et skift til en netværksadresse fjerner den automatiske indstilling for intern portal.

##### Internal portal URL {/* #internal-portal-url */}
Brug feltet **Portal URL** til den lokale sti eller filadresse; der findes ikke en separat editor til intern adresse.

Installer en portal ved at åbne **Settings > Profiles > din profil > Portal settings**, bruge installationshandlingen og vælge arkivet. Vent på udpakningen,
og bekræft derefter den foreslåede lokale adresse. Installation af filer og accept af adressen er to separate trin.
Brug fjernelseshandlingen i **Portal settings** for at fjerne en installeret intern portal.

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
Indstil versionerne af afspillermotor, JavaScript API og STB API samt billedets version, beskrivelse og dato.
Aktivér brugerdefineret User Agent, før du redigerer dens tekststreng.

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
MAC-adresse. Bekræftelse af en ændret startværdi genererer automatisk id'erne igen.
Tryk ikke på Reset, hvis startværdien skal bevares: Reset rydder den.

##### Device ID value {/* #device-id-value */}
Enheds-id'et. Brug den genererede værdi, eller indtast din egen.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Aktivér for at redigere Device ID 2 og signaturen.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Efter bekræftelse ryddes startværdien, og **Device ID**, **Device ID 2** og signaturen genereres igen ud fra profilens aktuelle værdier. Andre profilindstillinger bevares.

Manuel redigering af **Device ID** findes kun, når **Send Device ID** er aktiveret, og MAC-baserede id'er er slået fra.
Redigering af **Device ID 2** og **Signature** kræver desuden **Custom device ID 2 and signature**.
Automatisk beregnede værdier kan stadig læses, selvom de ikke kan redigeres.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Enhedsindstillingerne omfatter også Ministra-kompatibilitet og browseromdirigering. Ret dem kun efter portalens behov.

### Media player settings {/* #media-player-settings */}

Medieafspillerindstillinger for denne profil.
#### Media player {/* #media-player */}
Vælg profilens standardmedieafspiller.

Listen omfatter automatisk valg, Exo, Androids interne afspiller og en ekstern afspiller
samt eventuelle ekstra afspillere i din udgave. Vælg blandt de muligheder, appen viser.
Den interne afspillers codec-understøttelse afhænger af Android; eksterne afspillere åbner streams i en anden app.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Aktivér først UDPXY, når du har indtastet en gyldig HTTP/HTTPS-serveradresse.
##### UDPXY server URL {/* #udpxy-server-url */}
Du kan indtaste adressen, mens UDPXY er slået fra. En tom adresse accepteres kun, når funktionen er slået fra; en udfyldt adresse skal være gyldig HTTP/HTTPS.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Vælg den protokol, der skal erstatte streamens protokol, når UDPXY er aktiveret.
### Advanced settings {/* #advanced-settings */}
Profilspecifikke kompatibilitetsindstillinger omfatter CSS-rettelser, emulatordetektering, rettelser til baggrundsfarve, lokale filer og AJAX
og retur-/tastehændelser for eksterne afspillere. Hændelserne Back, Exit og OK afhænger af hændelsen for tilbagevenden til kanallisten.
Ret kun disse, hvis din portal eller eksterne afspiller kræver det.
