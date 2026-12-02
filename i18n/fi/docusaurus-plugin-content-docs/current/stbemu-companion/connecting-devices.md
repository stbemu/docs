---
title: Laitteiden yhdistäminen
sidebar_label: Laitteiden yhdistäminen
---

# Laitteiden yhdistäminen {/* #connecting-devices */}

## StbEmun etsiminen {/* #discover-stbemu */}

1. Yhdistä puhelin tai tabletti ja StbEmu-laite samaan saavutettavaan lähiverkkoon.
2. Avaa StbEmussa **Settings > Companion** ja ota palvelu käyttöön. Katso [StbEmun Companion-asetukset](../settings/companion.md).
3. Avaa Companionin **Devices**-sivu. Varmistetut laitteet näkyvät tallennettuina kortteina. Avaa hallittavan StbEmu-asennuksen kortti.

![Laitesivu etsii lähiverkosta](/img/companion/devices-empty.png)

Jos mitään ei näy, tarkista, että Companion-käyttö on sallittu StbEmussa ja Android sallii lähiverkkoyhteyden. Valitse **Retry** tai yhdistä käsin.

### Osoitteen lisääminen käsin {/* #add-an-address-manually */}

Valitse **Add by IP address**. Anna StbEmussa näkyvä **IPv4 or IPv6 address** ja portti, ja valitse **Connect**. Tyhjä portti tarkoittaa porttia **10000**. Anna IP-osoite, älä verkkosivun osoitetta tai palvelinnimeä. Käsin lisääminen ei ohita varmistusta tai pariliitosta. Kelvollisen tallennetun pariliitoksen laitteet voivat yhdistää ilman uutta koodia.

![Tallennettu laite odottaa pariliitosta](/img/companion/devices-saved.png)

## Pariliitoksen muodostaminen {/* #pair-a-device */}

1. Käynnistä pariliitos StbEmun kohdassa **Settings > Companion**, jotta koodi tulee näkyviin.
2. Anna koodi Companionin laitteen toimintosivun kenttään **Eight-digit pairing code**.
3. Valitse **Pair device** ja odota tilaa **Connected**.

![Pariliitoskoodin syöttäminen](/img/companion/pairing.png)

Jos koodi vanhenee, näytä uusi StbEmussa. Jos yritysmäärää rajoitetaan, odota ennen uutta yritystä. Pariliitos tallentuu myöhempiä yhteyksiä varten niin kauan kuin StbEmu sallii sen. Käyttöoikeuden peruminen StbEmussa estää myös tallennetun valtuutuksen käytön.

## Yhdistäminen uudelleen, nimeäminen tai poistaminen {/* #reconnect-rename-or-remove */}

**Disconnect** sulkee yhteyden ja säilyttää tallennetun laitteen. Yhdistä uudelleen avaamalla kortti ja valitsemalla **Connect**. Verkon vaihtuminen voi katkaista yhteyden; yhdistä uudelleen lähiverkkoyhteyden palattua.

Aseta paikallinen nimi kynäpainikkeella (**Rename device**). **Use app name** palauttaa StbEmun ilmoittaman nimen. Nimen muuttaminen tässä ei nimeä itse StbEmua uudelleen.

Roskakoripainike (**Remove device**) pyytää vahvistuksen. Se poistaa tallennetun yhteyden ja pariliitoksen tästä puhelimesta, säilyttää varmuuskopiot eikä muuta StbEmua. Poistettu laite ei ilmesty automaattisesti laitehaussa. Lisää se uudelleen toiminnolla **Add by IP address** ja muodosta uusi pariliitos.
