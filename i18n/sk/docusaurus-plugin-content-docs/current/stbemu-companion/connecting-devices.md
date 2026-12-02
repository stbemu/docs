---
title: Pripojenie zariadení
sidebar_label: Pripojenie zariadení
---

# Pripojenie zariadení {/* #connecting-devices */}

## Vyhľadanie StbEmu {/* #discover-stbemu */}

1. Pripojte telefón alebo tablet a zariadenie StbEmu k rovnakej dostupnej miestnej sieti.
2. V StbEmu otvorte **Settings > Companion** a zapnite službu. Pozrite si [nastavenia Companion v StbEmu](../settings/companion.md).
3. Otvorte stránku **Devices** v Companion. Overené zariadenia sa zobrazia ako uložené karty. Otvorte kartu inštalácie StbEmu, ktorú chcete spravovať.

![Stránka zariadení počas vyhľadávania v miestnej sieti](/img/companion/devices-empty.png)

Ak sa nič nezobrazí, skontrolujte, či je v StbEmu povolený prístup Companion a či Android povoľuje prístup k miestnej sieti. Vyberte **Retry** alebo sa pripojte ručne.

### Ručné pridanie adresy {/* #add-an-address-manually */}

Vyberte **Add by IP address**. Zadajte **IPv4 or IPv6 address** a port zobrazený v StbEmu a potom vyberte **Connect**. Pri prázdnom porte sa použije **10000**. Zadajte adresu IP, nie webovú adresu URL ani názov hostiteľa. Ručné zadanie neobchádza overovanie ani párovanie. Zariadenia s platným uloženým párovaním sa môžu znova pripojiť bez zadania nového kódu.

![Uložené zariadenie čakajúce na spárovanie](/img/companion/devices-saved.png)

## Spárovanie zariadenia {/* #pair-a-device */}

1. V StbEmu spustite párovanie v **Settings > Companion**, aby sa zobrazil kód.
2. Na stránke akcií zariadenia v Companion zadajte kód do **Eight-digit pairing code**.
3. Vyberte **Pair device** a počkajte na **Connected**.

![Zadávanie párovacieho kódu](/img/companion/pairing.png)

Ak platnosť kódu vyprší, zobrazte v StbEmu nový. Ak je počet pokusov obmedzený, pred ďalším pokusom počkajte. Párovanie sa uloží pre budúce pripojenia, pokiaľ ho StbEmu naďalej autorizuje. Odobratie prístupu v StbEmu zabráni aj použitiu uloženého oprávnenia.

## Opätovné pripojenie, premenovanie alebo odstránenie {/* #reconnect-rename-or-remove */}

**Disconnect** zatvorí pripojenie a ponechá uložené zariadenie. Na opätovné pripojenie otvorte jeho kartu a vyberte **Connect**. Zmena siete môže prerušiť pripojenia; po obnovení miestneho pripojenia sa znova pripojte.

Tlačidlom s ceruzkou (**Rename device**) nastavíte miestny názov. **Use app name** obnoví názov hlásený StbEmu. Premenovanie na tomto mieste nepremenuje samotné StbEmu.

Tlačidlo s košom (**Remove device**) vyžiada potvrdenie. Odstráni uložené pripojenie a párovanie z tohto telefónu, ponechá záložné súbory a v StbEmu nič nezmení. Odstránené zariadenie sa automaticky znova nezobrazí pri vyhľadávaní. Na jeho opätovné pridanie použite **Add by IP address** a znova ho spárujte.
