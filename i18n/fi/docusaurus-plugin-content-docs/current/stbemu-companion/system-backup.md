---
title: Androidin järjestelmävarmuuskopio
sidebar_label: Androidin järjestelmävarmuuskopio
---

# Androidin järjestelmävarmuuskopio {/* #android-system-backup */}

Avaa **Settings > Backups > System backup**. Androidin järjestelmävarmuuskopio voi onnistuneen Android-palautuksen jälkeen palauttaa Companionin asetukset, tallennetut laitteet ja nimet, varmennetun luottamuksen sekä yhä kelvolliset pariliitostunnisteet. Se on erillinen [StbEmun JSON-varmuuskopion](backups.md) palautuksesta pariliitettyyn laitteeseen.

## Include local archives {/* #include-local-archives */}

**Include local archives** on oletuksena käytössä. Se sisällyttää soveltuvat valmiit StbEmu-varmuuskopiot paikallisesta kirjastosta tuleviin järjestelmävarmuuskopioihin. Sen poistaminen käytöstä säilyttää paikalliset tiedostot ja Companionin asetukset sekä laitteet, mutta jättää arkistot pois tulevista kopioista. Se ei poista vanhempaa pilvisisältöä.

Sivu näyttää valitun koon arvion. Mittaa uudelleen toiminnolla **Refresh estimate**, tarkista Androidin varmuuskopioasetukset toiminnolla **Open Android settings** tai vie tiedostot itse toiminnolla **Open archive library / manual export**.

## Saatavuus ja rajat {/* #availability-and-limits */}

Järjestelmävarmuuskopio vaatii **Android 9:n tai uudemman**, vaikka Companion tukee Android 8:aa. Salattu pilvivarmuuskopio tarvitsee lisäksi tuetun tilin, turvallisen näytön lukituksen ja Androidin asiakaspään salauksen. Android määrää ajoituksen, siirtotavan soveltuvuuden ja palautuksen saatavuuden.

Pilven nimellinen kiintiö on **25 MiB**; käytettävissä oleva kiintiö voi olla pienempi. Laitteiden välisen siirron **256 MiB** on sovelluksen raja, ei lupaus siirtokapasiteetista. Jos koko valinta on liian suuri, jätä paikalliset arkistot pois tai vie ne käsin. Companion ei varmuuskopioi huomaamatta vain osaa valinnasta.

Arvio tai paikallinen valmisteluviesti ei vahvista Androidin tallentaneen pilvivarmuuskopiota. Puuttuva arvio ei tarkoita nollakokoista varmuuskopiota. Jos sivu ilmoittaa varmuuskopioinnin olevan pois käytöstä tai tukematon, vie arkistot käsin äläkä oleta tietojen olevan suojattuja.

## Androidin palautettua Companionin {/* #after-android-restores-companion */}

Palautetut laitteet on varmistettava ennen kuin ne näytetään yhdistettyinä. Yhä valtuutetut pariliitostunnisteet voivat yhdistää ilman uutta pariliitosta, mutta palautus ei kumoa StbEmussa tehtyä perumista. Palautetut kopiot jakavat samat valtuutukset; valtuutuksen peruminen vaikuttaa niihinkin.

Kirjasto näyttää valmiit arkistotiedostot, jotka todella palautettiin. Pelkät metatiedot eivät luo puuttuvia tiedostoja uudelleen. Keskeneräistä toimintoa ei lähetetä automaattisesti uudelleen; yhdistä ja tarkista [toimintojen tulokset](profiles.md#operation-results), kun ne ovat saatavilla.
