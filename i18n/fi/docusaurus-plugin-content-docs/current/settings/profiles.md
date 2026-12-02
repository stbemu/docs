---
id: profiles
title: Profiilit
sidebar_label: Profiilit
---

# STB-profiilit {/* #stb-profiles */}

**STB-profiili** on joukko asetuksia digisovittimen emulointia varten. Sovellus luo yhden profiilin ensimmäisellä käynnistyskerralla.
Voit muokata sitä tai lisätä profiileja eri portaalien lataamiseksi samalla laitteella.
Avaa **Settings > Profiles** ja valitse **Add profile**, tai valitse olemassa oleva profiili muokattavaksi.
Yleiskuva ryhmittelee asetukset kohtiin **Connection**, **Playback & device** ja **Manage profile**.
Käytettävissä olevat toiminnot riippuvat sovellusversiosta ja profiilin rajoituksista. Aktiivista profiilia ei voi poistaa;
vaihda ensin toiseen profiiliin. Poistaminen edellyttää vahvistusta.

Teksti- ja valintamuutokset vaativat vahvistuksen; kytkimet tallentuvat heti. Katso [Muutosten tallentaminen](/settings#saving-changes)
tietoja tarkistusvirheistä, ristiriitaisista muokkauksista ja tallennetuista muutoksista, jotka vaativat ajonaikaisen päivityksen.

StbEmu ei tarjoa, ylläpidä eikä indeksoi mediasisältöä tai IPTV-soittolistoja.
Käyttäjillä on oltava laillinen oikeus emulaattorin kautta käyttämäänsä sisältöön.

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
Profiilin nimi. Se voi olla mikä tahansa ei-tyhjä merkkijono.

### Portal settings {/* #portal-settings */}
Portaalikohtaiset asetukset.
##### Portal URL {/* #portal-url */}
Anna absoluuttinen **http://**- tai **https://**-osoite. Lähiverkon palvelimet, localhost, IPv6-osoitteet ja kansainväliset verkkotunnukset ovat tuettuja. Verkko-osoitteessa ei saa olla tyhjemerkkejä.
Sisäiselle portaalille hyväksytään myös absoluuttinen tiedostopolku tai tuettu absoluuttinen **file://**-osoite. Uudistettu muokkain ei hyväksy FTP-osoitteita.

##### Portal language {/* #portal-language */}
Portaalin oletuskieli kaksikirjaimisena [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) -kielikoodina.

#### HTTP Proxy settings {/* #http-proxy-settings */}
HTTP-välityspalvelimen asetukset.

##### Use HTTP proxy {/* #use-http-proxy */}
Ota käyttöön, jos haluat käyttää HTTP-välityspalvelinta.

##### Proxy host name {/* #proxy-host-name */}
Välityspalvelin määritetään erillään portista; oletuspalvelin on 127.0.0.1.
##### Proxy port {/* #proxy-port */}
Oletus: 3128. Palvelin- ja porttimuokkaimet ovat käytettävissä vain, kun **Use HTTP proxy** on käytössä.

##### Portal is internal {/* #portal-is-internal */}
Ota käyttöön, jos haluat käyttää sisäistä portaalia MAG-laitteille. Paikallinen portaaliosoite ottaa asetuksen käyttöön automaattisesti ja estää kytkimen käytön. Verkko-osoitteeseen vaihtaminen poistaa automaattisen sisäisen portaalin asetuksen.

##### Internal portal URL {/* #internal-portal-url */}
Anna paikallinen polku tai tiedosto-osoite kenttään **Portal URL**; erillistä sisäisen osoitteen muokkainta ei ole.

Asenna portaali avaamalla **Settings > Profiles > oma profiilisi > Portal settings**, valitsemalla asennustoiminto ja sen arkisto. Odota purkamista,
ja vahvista sitten ehdotettu paikallinen osoite. Tiedostojen asennus ja osoitteen hyväksyminen ovat erillisiä vaiheita.
Poista asennettu sisäinen portaali **Portal settings** -kohdan poistotoiminnolla.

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
Määritä toistomoottorin, JavaScript API:n ja STB API:n versiot sekä levykuvan versio, kuvaus ja päivämäärä.
Ota mukautettu User Agent käyttöön ennen sen merkkijonon muokkaamista.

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
MAC-osoite. Muutetun siemenarvon vahvistaminen luo tunnukset automaattisesti uudelleen.
Älä paina Reset, jos haluat säilyttää siemenarvon: Reset tyhjentää sen.

##### Device ID value {/* #device-id-value */}
Laitetunnus. Käytä luotua arvoa tai anna oma.

##### Custom device ID 2 and signature {/* #custom-device-id-2-and-signature */}
Ota käyttöön Device ID 2:n ja allekirjoituksen muokkaamista varten.

##### Device ID 2 {/* #device-id-2 */}
##### Signature {/* #signature */}
##### Reset device ID to default value {/* #reset-device-id-to-default-value */}
Vahvistamisen jälkeen siemenarvo tyhjennetään ja **Device ID**, **Device ID 2** sekä allekirjoitus luodaan uudelleen profiilin nykyisistä arvoista. Muut profiiliasetukset säilyvät.

**Device ID** -arvoa voi muokata käsin vain, kun **Send Device ID** on käytössä ja MAC-pohjaiset tunnukset eivät ole käytössä.
**Device ID 2**- ja **Signature**-arvojen muokkaus edellyttää lisäksi asetusta **Custom device ID 2 and signature**.
Automaattisesti johdetut arvot ovat luettavissa, vaikka muokkaus ei olisi käytettävissä.

#### Hardware settings {/* #hardware-settings */}
##### Vendor {/* #vendor */}
##### Hardware version {/* #hardware-version */}

Laiteasetuksiin kuuluvat myös Ministra-yhteensopivuus ja selaimen uudelleenohjaus. Muuta niitä vain portaalin vaatimusten mukaisesti.

### Media player settings {/* #media-player-settings */}

Tämän profiilin mediasoitinasetukset.
#### Media player {/* #media-player */}
Valitse tämän profiilin oletusmediasoitin.

Luettelo sisältää automaattisen valinnan, Exon, Androidin sisäisen soittimen ja ulkoisen soittimen
sekä mahdolliset muut koontiversiossasi olevat soittimet. Valitse sovelluksessa näkyvistä vaihtoehdoista.
Sisäisen soittimen koodekkituki riippuu Androidista; ulkoiset soittimet avaavat suoratoiston toisessa sovelluksessa.

#### UDPXY settings {/* #udpxy-settings */}
##### Enable UDPXY support {/* #enable-udxpy-support */}
Ota UDPXY käyttöön vasta kelvollisen HTTP/HTTPS-palvelinosoitteen antamisen jälkeen.
##### UDPXY server URL {/* #udpxy-server-url */}
Voit antaa osoitteen UDPXY:n ollessa pois käytöstä. Tyhjä osoite sallitaan vain silloin; annetun osoitteen on oltava kelvollinen HTTP/HTTPS-osoite.
##### Overwrite stream protocol {/* #overwrite-stream-protocol */}
Valitse suoratoiston protokollan ohitus, kun UDPXY on käytössä.
### Advanced settings {/* #advanced-settings */}
Profiilikohtaisia yhteensopivuusasetuksia ovat CSS-korjaukset, emulaattorin tunnistus, taustaväri-, paikallistiedosto- ja AJAX-korjaukset
sekä ulkoisten soittimien paluu- ja näppäintapahtumat. Back-, Exit- ja OK-tapahtumavalinnat riippuvat kanavaluetteloon paluun tapahtumavalinnasta.
Muuta näitä vain portaalisi tai ulkoisen soittimesi sitä vaatiessa.
