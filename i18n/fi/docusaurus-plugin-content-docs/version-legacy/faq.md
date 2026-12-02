---
id: faq
title: Usein kysytyt kysymykset
sidebar_label: Usein kysytyt kysymykset
---

import FAQ from '@site/src/components/FAQ';

# Usein kysytyt kysymykset {/* #faq */}

<FAQ id="google-play-pay-again" question="Maksoin StbEmu Prosta Google Playssa, mutta en voi ladata sitä. Google Play pyytää maksamaan uudelleen">
    Tämä on tunnettu Google Playn ongelma. Odota enintään 24 tuntia, jotta Google Play ehtii käsitellä maksun ja päivittää laitteidesi tiedot.
    Voit myös avata selaimen tietokoneella tai mobiililaitteella, siirtyä [Google Playhin](https://play.google.com/store),
    etsiä StbEmu Pron ([suora linkki](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro))
    ja asentaa sen laitteisiisi etänä.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Sovellus nollaa äänenvoimakkuuden kanavaa vaihtaessani">
    Tämä on tunnettu ongelma joissakin Sonyn, Philipsin ja Xiaomin laitteissa. Se voi koskea muitakin laitteita.

    Korjaa ongelma määrittämällä sovellus käyttämään järjestelmän yhteistä äänenvoimakkuutta:
    siirry kohtaan [Settings](settings/index.md) > [Common settings](settings/common_settings.md) ja ota käyttöön ***Always use system volume level***.
    Ota muutokset käyttöön lataamalla aktiivinen portaali uudelleen sovelluksen valikosta.
</FAQ>

<FAQ id="customize-portal-ui" question="Miten voin mukauttaa portaalin käyttöliittymää? En pidä väreistä tai kuvakkeista">
    Portaalit sijaitsevat IPTV-palveluntarjoajasi palvelimilla. Voit mukauttaa käyttöliittymää vain, jos palveluntarjoajasi tarjoaa siihen mahdollisuuden.
    Useimmat portaalit eivät tue käyttöliittymän mukauttamista, joten vain IPTV-palveluntarjoaja voi muuttaa niiden ulkoasua.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="Kanavat katoavat suosikeista portaalin uudelleenlatauksen jälkeen, tai en voi järjestää niitä uudelleen">
    Kaikki kanavaluettelot, myös suosikit, tallennetaan IPTV-palveluntarjoajasi palvelimille. Jos sovellus ei lataa suosikkejasi
    tai lataa ne väärässä järjestyksessä, IPTV-palveluntarjoajasi on määrittänyt portaalin virheellisesti.
    Vain palveluntarjoajasi voi korjata ongelman.
</FAQ>

<FAQ id="channels-buffer" question="Kanavien toisto puskuroi usein">
    Toistuva puskurointi tarkoittaa yleensä, ettei verkkoyhteytesi tai IPTV-palveluntarjoajasi yhteys ole riittävän luotettava tai nopea
    videon suoratoistoon laitteellesi. Jos olet varma, että oma yhteytesi toimii oikein, ilmoita ongelmasta IPTV-palveluntarjoajallesi.
</FAQ>

<FAQ id="m3u-support" question="Tukeeko sovellus M3U-soittolistoja?">
    StbEmu ei tue M3U- tai muita soittolistoja. Se tukee vain MAG-laitteille suunniteltuja portaaleja.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="En voi luoda tai palauttaa varmuuskopiota sovelluksessa">
    Tämä toiminto toimii tällä hetkellä oikein vain Android 10:ssä ja vanhemmissa. Android 11:stä alkaen sovellukset voivat oletuksena lukea ja kirjoittaa tiedostoja
    vain omissa kansioissaan. Sovellukset voivat pyytää oikeutta muihin kansioihin, mutta se ei toimi joissakin
    Android TV -laitteissa ja digisovittimissa. Taustalla olevia ongelmia ei korjata:
    [1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

    Jos ongelma koskee laitettasi, et voi luoda tai palauttaa varmuuskopioita sillä.
</FAQ>
