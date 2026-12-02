---
title: Prenos profilov a nastavení
sidebar_label: Prenosy profilov
---

# Prenos profilov a nastavení {/* #transferring-profiles-and-settings */}

Prenos použite na priame kopírovanie vybratého obsahu medzi dvomi rôznymi spárovanými inštaláciami StbEmu. Obe musia byť pripojené a podporovať vybraté zdrojové a cieľové akcie. Pre kópiu v rovnakej inštalácii použite [Copy profile > This device](profiles.md#copy-a-profile).

![Obrazovka prenosu čakajúca na kompatibilný cieľ](/img/companion/transfer.png)

## Výber a kontrola {/* #select-and-review */}

1. Otvorte zdrojové zariadenie a vyberte **Transfer to another device**.
2. Vyberte **Destination device**. Ak žiadne nie je dostupné, vráťte sa na **Devices**, pripojte iné spárované zariadenie a skúste to znova.
3. Vyberte **Application settings and remote mappings**, profily alebo oboje. Pre profily zvoľte **Do not copy profiles**, **All profiles** alebo **Choose individual profiles**. Musí byť vybratá aspoň jedna kategória.
4. Vyberte **Review transfer**. Skontrolujte nové profily, zmeny nastavení, dôsledky mapovaní ovládača, zmeny aktívneho profilu, vylúčenia a nekompatibility.
5. Vyberte **I confirm these changes** a potom **Confirm transfer**.

Individuálny výber vyžaduje úplný aktuálny zoznam zdrojových profilov. Ak vybratý profil zmizne, použite **Refresh** na kontrolu zoznamu a potom výslovne zrušte výber profilov, ktoré stále chýbajú. Obnovenie potichu neodstraňuje ani nenahrádza vybraté profily.

## Čo sa zmení {/* #what-changes */}

Prenesené profily sú nové kópie s novými identitami v cieli. Existujúce cieľové profily zostávajú zachované. Adresy MAC, sériové čísla, identifikátory zariadení a ďalšie hodnoty profilu sa zachovávajú, takže kopírovanie nevytvára nové predplatné ani autorizáciu poskytovateľa. Tento postup nemá výber **Merge**/**Replace all**; tieto režimy patria k [obnoveniu zálohy](backups.md#restore-a-backup).

Prenosy iba profilov ponechávajú nastavenia cieľovej aplikácie, mapovania ovládača a aktívny výber. Prenosy iba nastavení ponechávajú cieľové profily a aktívny výber. Pri kopírovaní oboch sa zdrojový aktívny profil stane aktívnym prostredníctvom svojej novej kópie iba vtedy, ak je zahrnutý; inak zostane zachovaný aktívny výber cieľa.

Nastavenia aplikácie zahŕňajú prenosné predvoľby StbEmu a mapovania tlačidiel ovládača, nie jazyk alebo tému Companion, oprávnenia párovania, identitu služby ani históriu operácií. Nepodporované hodnoty sa nahlásia namiesto tichého zahodenia. Pred potvrdením skontrolujte nastavenia súvisiace s heslami a ďalšie prepisované nastavenia. Niektoré uložené nastavenia vyžadujú zmenu životného cyklu StbEmu alebo reštart; pozrite si [použitie uložených nastavení](backups.md#results-and-applying-saved-settings).

Keď Companion oznámi overenie zdrojovej snímky, daný konkrétny pokus môže pokračovať aj po odpojení zdroja. Prenos nevytvorí trvalú položku v knižnici záloh. Pri neistých výsledkoch alebo zrušení použite [výsledky operácií](profiles.md#operation-results).
