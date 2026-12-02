---
title: Varmuuskopiointi ja palautus
sidebar_label: Varmuuskopiointi ja palautus
---

# Varmuuskopiointi ja palautus {/* #backups-and-restore */}

Companionin **Backups**-kirjasto tallentaa valmiit StbEmun JSON-varmuuskopiot yksityisesti puhelimeen tai tablettiin. Tallennetut tiedostot ovat käytettävissä ilman verkkoyhteyttä. Kirjasto on erillinen [Androidin järjestelmävarmuuskopiosta](system-backup.md), joka suojaa Companionin omaa tilaa.

![Varmuuskopiokirjasto ja laitteen varmuuskopion luominen](/img/companion/backup-library.png)

## Tiedostojen tallennus ja hallinta {/* #save-and-manage-files */}

- **Create backup:** avaa yhdistetyn pariliitetyn laitteen **Create backup** -toiminto, anna **Backup name** ja valitse **Create backup**. Odota ilmoitusta **Backup saved**.
- **Import backup:** avaa sovelluksen valikosta **Backups**, valitse **Import backup** ja StbEmun JSON-tiedosto. Paikallinen tuonti, vienti ja jakaminen eivät vaadi yhdistettyä StbEmu-laitetta.
- **Export JSON:** valitse toiminto varmuuskopion kirjastomerkinnästä ja sitten ulkoinen kohde.
- **Share JSON:** avaa Androidin jakonäkymä valitsemalla toiminto varmuuskopion kirjastomerkinnästä. Sen avaaminen ei vahvista toimitusta valittuun sovellukseen.
- **Delete local backup:** vahvista paikallisen kopion poisto. Lähteen StbEmu-laite säilyy ennallaan.

JSON-raja on **16 MiB (16,777,216 tavua)**. Tuodut tiedostot tarkistetaan ja niiden alkuperäiset tavut säilyvät. Tuotu tiedosto merkitään tekstillä **Source device unknown**; eheystarkistus ei todista tekijää. Epäonnistunut ulkoinen vienti voi jättää keskeneräisen kohdetiedoston, mutta nykyiset paikalliset varmuuskopiot säilyvät.

:::note
Varmuuskopiot voivat sisältää salasanoja, portaalitietoja ja laitetunnisteita. Vienti ja jakaminen säilyttävät nämä arvot; valitse kohde tai vastaanottaja sen mukaisesti.
:::

## Varmuuskopion palauttaminen {/* #restore-a-backup */}

1. Valitse **Restore backup** kirjastomerkinnästä tai laitteen toimintosivulta.
2. Valitse **Destination device**, **Backup to restore** ja tuettu **Restore mode**.
3. Valitse **Review restore**. Tarkista lisättävät, korvattavat ja poistettavat profiilit, **Changed settings**, näppäinmääritykset, pois jätetyt paikalliset metatiedot sekä yhteensopimattomat tai lukitut kentät.
4. Valitse vahvistusruutu ja sitten **Apply restore**.

![Palautusnäkymä, joka näyttää Merge-toiminnan](/img/companion/restore.png)

**Merge** korvaa saman UUID:n profiilit, lisää uudet ja säilyttää profiilit, jotka ovat vain kohteessa. **Replace all** poistaa lisäksi kohdeprofiilit, joita ei ole varmuuskopiossa. Vastaavuus perustuu tunnisteisiin, ei profiilinimiin. Molemmat tilat palauttavat siirrettävät sovellusasetukset ja näppäinmääritykset. Kohteen paikalliset metatiedot, kuten paikalliset rivitunnisteet, sovellusversio ja päivityskansio, jätetään pois.

:::warning
Tarkista jokainen korvaus ja poisto ennen käyttöönottoa. Replace all korvaa profiilijoukon; sillä ei lisätä vain valittuja profiileja. Käytä valikoiviin kopioihin [profiilien siirtoa](transferring-profiles.md).
:::

## Tulokset ja tallennettujen asetusten käyttöönotto {/* #results-and-applying-saved-settings */}

Vanhentunut esikatselu vaatii toiminnon **Start a new attempt** ja uuden tarkistuksen. Jos lopputulos on epävarma, tarkista [toimintojen tulokset](profiles.md#operation-results) ennen palautuksen toistamista. Palautuksen tuloksen voi tarkistaa kohdelaitteelta, vaikka alkuperäistä varmuuskopiota ei enää olisi.

Tallennetut asetukset ja ajonaikaiset vaikutukset ovat erillisiä. Muutetut virtuaalikaukosäätimen asetukset tulevat voimaan StbEmun seuraavalla normaalilla keskeytyksellä ja jatkamisella, välimuistin koko vaatii prosessin uudelleenkäynnistyksen ja kieli voi luoda aktiviteetin uudelleen. UPnP-yhteensopivuuslippu ei muuta nykyistä UPnP-ajonaikaista tilaa edes uudelleenkäynnistyksen jälkeen. **Check result** ei yritä näitä ajonaikaisia päivityksiä uudelleen.
