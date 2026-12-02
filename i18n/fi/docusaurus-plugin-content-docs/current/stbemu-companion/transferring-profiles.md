---
title: Profiilien ja asetusten siirtäminen
sidebar_label: Profiilien siirto
---

# Profiilien ja asetusten siirtäminen {/* #transferring-profiles-and-settings */}

Kopioi valittu sisältö siirrolla suoraan kahden eri pariliitetyn StbEmu-asennuksen välillä. Molempien on oltava yhdistettyinä ja tuettava valittuja lähde- ja kohdetoimintoja. Kopioi samassa asennuksessa toiminnolla [Copy profile > This device](profiles.md#copy-a-profile).

![Siirtonäkymä odottaa yhteensopivaa kohdetta](/img/companion/transfer.png)

## Valitseminen ja tarkistaminen {/* #select-and-review */}

1. Avaa lähdelaite ja valitse **Transfer to another device**.
2. Valitse **Destination device**. Jos kohdetta ei ole, palaa kohtaan **Devices**, yhdistä toinen pariliitetty laite ja yritä uudelleen.
3. Valitse **Application settings and remote mappings**, profiilit tai molemmat. Valitse profiileille **Do not copy profiles**, **All profiles** tai **Choose individual profiles**. Ainakin yksi luokka on valittava.
4. Valitse **Review transfer**. Tarkista uudet profiilit, asetusmuutokset, näppäinmääritysten vaikutukset, aktiivisen profiilin muutokset, pois jätettävät tiedot ja yhteensopimattomuudet.
5. Valitse **I confirm these changes** ja sitten **Confirm transfer**.

Yksittäinen valinta vaatii täydellisen ajantasaisen lähdeprofiililuettelon. Jos valittu profiili katoaa, tarkista luettelo toiminnolla **Refresh** ja poista sitten yhä puuttuvien profiilien valinta erikseen. Päivitys ei poista tai korvaa valittuja profiileja huomaamatta.

## Mitä muuttuu {/* #what-changes */}

Siirretyt profiilit ovat uusia kopioita, joilla on uudet kohdetunnisteet. Nykyiset kohdeprofiilit säilyvät. MAC-osoitteet, sarjanumerot, laitetunnukset ja muut profiiliarvot säilyvät, joten kopiointi ei luo uutta tilausta tai palveluntarjoajan valtuutusta. Tässä työnkulussa ei ole valintaa **Merge**/**Replace all**; nämä tilat kuuluvat [varmuuskopion palautukseen](backups.md#restore-a-backup).

Pelkkien profiilien siirto säilyttää kohteen sovellusasetukset, näppäinmääritykset ja aktiivisen valinnan. Pelkkien asetusten siirto säilyttää kohdeprofiilit ja aktiivisen valinnan. Molempia kopioitaessa lähteen aktiivisen profiilin uusi kopio aktivoituu vain, jos kyseinen profiili on mukana; muuten kohteen aktiivinen valinta säilyy.

Sovellusasetukset sisältävät siirrettävät StbEmu-asetukset ja kaukosäätimen näppäinmääritykset, mutta eivät Companionin kieltä tai teemaa, pariliitosvaltuutuksia, palvelutunnistetta tai toimintahistoriaa. Arvoista, joita ei tueta, ilmoitetaan eikä niitä hylätä huomaamatta. Tarkista salasanat ja muut korvattavat asetukset ennen vahvistamista. Jotkin tallennetut asetukset tarvitsevat StbEmun elinkaarimuutoksen tai uudelleenkäynnistyksen; katso [tallennettujen asetusten käyttöönotto](backups.md#results-and-applying-saved-settings).

Kun Companion ilmoittaa lähdetilannekuvan varmistetuksi, juuri kyseinen yritys voi jatkua lähteen katkaistessa yhteyden. Siirto ei luo pysyvää varmuuskopiokirjastomerkintää. Jos tulos on epävarma tai toiminto perutaan, käytä [toimintojen tuloksia](profiles.md#operation-results).
