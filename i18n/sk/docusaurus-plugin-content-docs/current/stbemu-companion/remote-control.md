---
title: Diaľkové ovládanie
sidebar_label: Diaľkové ovládanie
---

# Diaľkové ovládanie {/* #remote-control */}

Otvorte pripojené zariadenie a vyberte **Remote control**. Akcia sa zobrazuje iba vtedy, ak zariadenie podporuje autorizovaný vzdialený vstup. Tieto ovládacie prvky ovládajú StbEmu a jeho portál; sú oddelené od staršej služby ovládača MAG opísanej v časti [Legacy remote](../settings/common_settings.md#legacy-remote).

![Posúvateľný diaľkový ovládač s farebnými tlačidlami a smerovým ovládaním](/img/companion/remote-control.png)

Klepnutím na tlačidlo vykonáte jeho bežnú akciu. Podržaním vykonáte dlhú akciu alebo opakované stláčanie, ak je podporované. Uvoľnením podržanie ukončíte. Dostupné tlačidlá a správanie podržania závisia od zariadenia; nie každé tlačidlo podporuje opakovanie. Posunutím zobrazíte ostatné ovládacie prvky vrátane prehrávania, hlasitosti, kanálov a číselných tlačidiel.

Naraz je aktívne iba jedno gesto tlačidla. Odchod zo stránky ovládača alebo aplikácie, strata pripojenia alebo autorizácie zrušia aktívny vstup. Vzdialený vstup sa po opätovnom pripojení neopakuje: znova sa pripojte a vedome stlačte tlačidlo znova.

## Význam spätnej väzby {/* #read-the-feedback */}

Miestna odozva stlačenia alebo podržania znamená, že Companion rozpoznal vaše gesto. **Awaiting device confirmation** znamená, že sa ešte čaká na výsledok. **Device accepted input** potvrdzuje, že StbEmu prijal vstup, nie nevyhnutne dokončenie akcie kanála alebo portálu.

Pri **Input target unavailable** skontrolujte pripojenie. Pri **Authorization expired. Pair again.** zobrazte v StbEmu nový kód a zadajte ho do Companion. Ak akcia už nie je podporovaná, prestaňte ju používať a skontrolujte dostupné ovládacie prvky. Ak vstup zostáva nedostupný, znova sa pripojte.

Vibrácie ovládača zmeníte v **Settings > Interface > Remote control haptic feedback**. Sú nezávislé od **UI haptic feedback**; vizuálna odozva zostáva dostupná aj pri vypnutých vibráciách.
