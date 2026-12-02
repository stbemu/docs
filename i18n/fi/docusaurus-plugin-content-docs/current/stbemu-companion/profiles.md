---
title: Profiilien hallinta
sidebar_label: Profiilit
---

# Profiilien hallinta {/* #managing-profiles */}

Avaa yhdistetty laite ja valitse **Profiles**. Luettelo näyttää profiilien nimet, tunnisteet (UUID) ja saatavilla olevat portaaliosoitteet. Avaa profiilin asetukset valitsemalla se. **Load more** näyttää lisää sivuja ja **Refresh** päivittää tiedot. Toiminnot riippuvat laitteen tukemista käyttöoikeuksista.

## Luominen, muokkaaminen ja poistaminen {/* #create-edit-and-delete */}

- Valitse luettelosta **Create profile**. Tuettuja luontikenttiä ovat **Name** ja **Portal URL**. Muuttamattomat kentät käyttävät StbEmun oletusarvoja.
- Avaa profiili ja valitse **Edit profile** muuttaaksesi tuettuja muokattavia kenttiä. Vain muokatut kentät muuttuvat; laitteessa säilytetyt lisäasetukset pysyvät ennallaan.
- Valmistele poisto valitsemalla **Delete profile**. Tarkista mahdollinen aktiivisen profiilin muutos tai korvaava profiili ennen vahvistamista.

Valitse **Review changes**, tarkista esikatselu ja varoitukset, ja valitse **Confirm changes** tai **Confirm deletion**. Ensimmäinen toiminto ei heti tallenna tai poista profiilia. Yhteensopimattomia muutoksia ei voi vahvistaa. Jos profiili tai kentät muuttuvat muokkauksen aikana, päivitä ja tarkista uudelleen.

StbEmun profiilikenttien merkitykset selitetään kohdassa [STB-profiilit](../settings/profiles.md).

## Profiilin kopioiminen {/* #copy-a-profile */}

Avaa profiili ja valitse **Copy profile**. Kopioi samalle laitteelle valitsemalla **This device**, tarkista ja vahvista muutokset. Kopiolla on uusi tunniste; älä tunnista sitä pelkän nimen perusteella. Onnistumisen jälkeen saatavilla oleva **Edit copied profile** avaa palautetun kopion alkuperäisen sijaan.

Toisen soveltuvan pariliitetyn laitteen valitseminen avaa [siirto-oppaan työnkulun](transferring-profiles.md) tämä profiili valittuna.

## Toimintojen tulokset {/* #operation-results */}

Jos yhteys epäonnistuu tai tulos on epävarma, avaa laitteen **Recent operation results** ja käytä **Check result** ennen uutta muutosta. Tarkistus vaatii valtuutetun yhteyden ja kysyy alkuperäisen toiminnon tilaa lähettämättä muutosta uudelleen. Tämä koskee myös [siirtoja](transferring-profiles.md) ja [varmuuskopioiden palautuksia](backups.md).

Vanhentunut esikatselu vaatii uuden nimenomaisen tarkistuksen. Peruuttaminen ja tallennus voivat osua samanaikaisesti, joten lue lopputulos äläkä oleta toiminnon **Cancel operation** peruneen muutokset. **Changes saved on the device** vahvistaa tietojen tallennuksen; ajonaikainen päivitys voi vielä odottaa. Tuloksen tarkistaminen ei yritä päivitystä uudelleen eikä luo poistettua profiilikopiota uudestaan historian tarkistuksen yhteydessä.
