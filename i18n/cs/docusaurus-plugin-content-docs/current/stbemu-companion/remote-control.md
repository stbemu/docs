---
title: Dálkové ovládání
sidebar_label: Dálkové ovládání
---

# Dálkové ovládání {/* #remote-control */}

Otevřete připojené zařízení a vyberte **Remote control**. Akce se zobrazí jen tehdy, pokud zařízení podporuje povolený vzdálený vstup. Tyto ovládací prvky ovládají StbEmu a jeho portál; jsou oddělené od starší služby ovladače MAG popsané v [Legacy remote](../settings/common_settings.md#legacy-remote).

![Posuvný ovladač s barevnými tlačítky a směrovým křížem](/img/companion/remote-control.png)

Klepnutím na tlačítko provedete běžnou akci. Podržením vyvoláte dlouhý stisk nebo opakované stisky, pokud jsou podporovány. Uvolněním podržení ukončíte. Dostupná tlačítka a chování při podržení závisí na zařízení; opakování nepodporuje každé tlačítko. Posunutím zobrazíte další ovládací prvky včetně přehrávání, hlasitosti, kanálů a číslic.

Současně je aktivní pouze jedno gesto tlačítka. Opuštění stránky ovladače či aplikace, ztráta spojení nebo oprávnění zruší aktivní vstup. Po opětovném připojení se vstup neopakuje: připojte se a záměrně stiskněte tlačítko znovu.

## Význam zpětné vazby {/* #read-the-feedback */}

Místní zpětná vazba stisku či podržení znamená, že Companion rozpoznal gesto. **Awaiting device confirmation** znamená, že se na výsledek ještě čeká. **Device accepted input** potvrzuje přijetí vstupu ve StbEmu, nikoli nutně dokončení akce kanálu či portálu.

Při **Input target unavailable** zkontrolujte připojení. Při **Authorization expired. Pair again.** zobrazte ve StbEmu nový kód a zadejte jej v Companion. Pokud akce již není podporována, přestaňte ji používat a zkontrolujte dostupné ovládací prvky. Pokud vstup zůstává nedostupný, připojte se znovu.

Vibrace ovladače změníte v **Settings > Interface > Remote control haptic feedback**. Toto nastavení je nezávislé na **UI haptic feedback**; viditelná zpětná vazba zůstává dostupná i při vypnutých vibracích.
