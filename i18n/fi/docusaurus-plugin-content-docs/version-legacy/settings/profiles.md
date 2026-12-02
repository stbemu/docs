---
id: profiles
title: Profiilit
sidebar_label: Profiilit
---

# STB-profiilit {/* #stb-profiles */}

**STB-profiili** on joukko asetuksia digisovittimen emulointia varten. Sovellus luo yhden profiilin ensimmäisellä käynnistyskerralla.
Voit muokata sitä tai lisätä profiileja eri portaalien lataamiseksi samalla laitteella.
Luo profiili kaksoisnapauttamalla näyttöä, jotta valikko tulee näkyviin yläreunaan tai sivulle [^1].
Valitse **Settings** ja sitten **Profiles**, jossa voit lisätä tai muokata profiileja.

StbEmu ei tarjoa, ylläpidä eikä indeksoi mediasisältöä tai IPTV-soittolistoja.
Käyttäjillä on oltava laillinen oikeus emulaattorin kautta käyttämäänsä sisältöön.

[^1]: Jos käytät 3D-kaukosäädintä tai hiirtä, liikuta osoitinta, napsauta näyttöä ja avaa sovelluksen valikko yläreunasta.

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
Profiilin nimi. Se voi olla mikä tahansa ei-tyhjä merkkijono.

### Portal settings {/* #portal-settings */}
Portaalikohtaiset asetukset.
##### Portal URL {/* #portal-url */}
Portaalin osoite. Sen on alettava protokollalla (**http://**, **https://**, **ftp://** jne.).

##### Portal language {/* #portal-language */}
Portaalin oletuskieli kaksikirjaimisena [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) -kielikoodina.

#### HTTP Proxy settings {/* #http-proxy-settings */}
HTTP-välityspalvelimen asetukset.

##### Use HTTP proxy {/* #use-http-proxy */}
Ota käyttöön, jos haluat käyttää HTTP-välityspalvelinta.

##### Proxy host name {/* #proxy-host-name */}
##### Proxy port {/* #proxy-port */}

##### Portal is internal {/* #portal-is-internal */}
Ota käyttöön, jos haluat käyttää sisäistä portaalia MAG-laitteille.

##### Internal portal URL {/* #internal-portal-url */}

### STB configuration {/* #stb-configuration */}
Emuloinnin pääasetukset.

#### STB Model {/* #stb-model */}
Emuloitava STB-malli.

#### Firmware {/* #firmware */}
Emuloitava **laiteohjelmisto**; varsinaista laiteohjelmistoa ei asenneta. Jotkin portaalit vaativat tietyn laiteohjelmiston.
Valitse se silloin luettelosta, jos se on saatavilla.
Useimmissa tuetuissa STB-malleissa on vain **Generic**-laiteohjelmisto, joka yleensä vastaa uusinta versiota.

Saatavilla olevat laiteohjelmistot:
* Generic: yleensä uusin saatavilla oleva laiteohjelmisto.
* Custom (vain MAG 250): mukautettava laiteohjelmisto. Käytä tätä, jos sinun on muutettava tiettyjä laiteohjelmistoasetuksia.

Useimpien käyttäjien kannattaa käyttää oletuksena valittua **Generic**-laiteohjelmistoa.

#### Firmware settings {/* #firmware-settings */}
Asetus on käytettävissä vain **Custom**-laiteohjelmistolla (tällä hetkellä vain MAG 250:ssä).
Määritä sillä erityiset laiteohjelmistoasetukset, kuten versio tai mukautettu User Agent -merkkijono.

#### User Agent {/* #user-agent */}
Sovelluksen verkkoselaimen User Agent -merkkijono.

#### Screen resolution {/* #screen-resolution */}
Emuloitava näytön tarkkuus; tämä ei muuta näytön todellista tarkkuutta.
Valitse portaalisi tukema tarkkuus, yleensä **1280x720**.

#### MAC address {/* #mac-address */}
Emuloidun laitteen MAC-osoite. Voit käyttää omistamasi todellisen MAG 250 -laitteen MAC-osoitetta
tai 12 satunnaista heksadesimaalimerkkiä (0–9, A–F), pareittain kaksoispisteillä erotettuina. [^wrong_mac]

Useimmat portaalit edellyttävät MAC-osoitteen alkavan osalla 00:1A:79.

[^wrong_mac]: Joillakin vain Wi-Fiä käyttävillä laitteilla luotu MAC-osoite voi olla **00:1A:79:00:00:00**.
    Tämä tarkoittaa, ettei sovellus voinut tunnistaa osoitetta oikein Androidin rajoitusten vuoksi.
    Korvaa osa **00:00:00** satunnaisilla heksadesimaalimerkeillä säilyttäen kaksoispisteet parien välissä.

#### Serial number {/* #serial-number */}
Emuloidun laitteen sarjanumero. Useimmat portaalit eivät tarkista sitä, joten mikä tahansa merkkijono toimii yleensä.

#### Device ID {/* #device-id */}
Laitetunnuksen asetukset.

##### Use MAC-based device ID {/* #use-mac-based-device-id */}
Luo laitetunnus laitteen MAC-osoitteesta. Paina **Reset device ID**, kun olet ottanut asetuksen käyttöön tai
poistanut sen käytöstä, jotta tunnus luodaan uudelleen.

##### Send Device ID {/* #send-device-id */}
Lähetä laitetunnus portaalin pyytäessä sitä. Jos asetus ei ole käytössä, sovellus lähettää tyhjän merkkijonon.

##### Device ID random seed {/* #device-id-random-seed */}
Laitetunnuksen luomiseen käytettävä siemenarvo. Käytä samaa arvoa kaikissa laitteissa, joilla on sama portaaliosoite ja
MAC-osoite. Paina **Reset device ID** muutettuasi tätä arvoa.

##### Device ID value {/* #device-id-value */}
Laitetunnus. Käytä luotua arvoa tai anna oma.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Ota käyttöön Device ID 2:n ja allekirjoituksen muokkaamista varten.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Luo **Device ID**, **Device ID 2** ja allekirjoitus uudelleen.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

#### IP address {/* #ip-address */}
Portaalille pyynnöstä lähetettävä IP-osoite. Tämä on emuloitu osoite, ei laitteen todellinen IP-osoite.
Useimmat portaalit eivät käytä tätä tietoa, joten sitä ei yleensä tarvitse muuttaa.
### Media player settings {/* #media-player-settings */}

Tämän profiilin mediasoitinasetukset.
#### Media player {/* #media-player */}
Valitse tämän profiilin oletusmediasoitin.

| Soitin | Kuvaus | Huomautus |
|-----------------|------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------|
| Exo | [GitHub](https://github.com/google/ExoPlayer) | Oletussoitin, jota suositellaan useimmille laitteille |
| VLC | [Verkkosivusto](https://www.videolan.org) | |
| MPV             | [GitHub](https://github.com/mpv-android/mpv-android)                                                                                                 |                                                         |
| Ijk | [GitHub](https://github.com/bilibili/ijkplayer) | Ei tue tekstityksiä |
| Internal player | Käyttää Androidin soitinta. Tuetut koodekit riippuvat laitteen Android-versiosta. | Ei tue tekstityksiä |
| External player | Käytä lähes mitä tahansa ulkoista soitinta. Integraatio emulaattoriin ei ole käytettävissä; suoratoistot avautuvat toisessa sovelluksessa. | |

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
##### UDPXY server URL {/* #udpxy-server-url */}
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
### Advanced settings {/* #advanced-settings */}
