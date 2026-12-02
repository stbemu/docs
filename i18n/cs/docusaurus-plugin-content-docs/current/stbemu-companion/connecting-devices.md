---
title: Připojení zařízení
sidebar_label: Připojení zařízení
---

# Připojení zařízení {/* #connecting-devices */}

## Vyhledání StbEmu {/* #discover-stbemu */}

1. Připojte telefon či tablet a zařízení StbEmu ke stejné vzájemně dostupné místní síti.
2. Ve StbEmu otevřete **Settings > Companion** a zapněte službu. Viz [nastavení Companion ve StbEmu](../settings/companion.md).
3. Otevřete stránku **Devices** v Companion. Ověřená zařízení se zobrazují jako uložené karty. Otevřete kartu instalace StbEmu, kterou chcete spravovat.

![Stránka zařízení prohledávající místní síť](/img/companion/devices-empty.png)

Pokud se nic nezobrazí, ověřte, že je ve StbEmu povolen přístup Companion a že Android povoluje přístup do místní sítě. Vyberte **Retry** nebo se připojte ručně.

### Ruční zadání adresy {/* #add-an-address-manually */}

Vyberte **Add by IP address**. Zadejte **IPv4 or IPv6 address** a port zobrazený ve StbEmu a vyberte **Connect**. Prázdný port znamená **10000**. Zadejte IP adresu, nikoli URL webu nebo jméno hostitele. Ruční zadání neobchází ověřování ani párování. Zařízení s platným uloženým párováním se mohou znovu připojit bez zadání nového kódu.

![Uložené zařízení čekající na spárování](/img/companion/devices-saved.png)

## Spárování zařízení {/* #pair-a-device */}

1. Ve StbEmu v **Settings > Companion** spusťte párování, aby se zobrazil kód.
2. Na stránce akcí zařízení v Companion zadejte kód do **Eight-digit pairing code**.
3. Vyberte **Pair device** a počkejte na **Connected**.

![Zadání párovacího kódu](/img/companion/pairing.png)

Pokud kód vyprší, zobrazte ve StbEmu nový. Při omezení četnosti pokusů před dalším pokusem počkejte. Párování se ukládá pro další připojení, dokud jej StbEmu povoluje. Odvolání přístupu ve StbEmu zabrání také použití uloženého oprávnění.

## Opětovné připojení, přejmenování a odebrání {/* #reconnect-rename-or-remove */}

**Disconnect** uzavře připojení a zachová uložené zařízení. Pro opětovné připojení otevřete jeho kartu a vyberte **Connect**. Změna sítě může připojení přerušit; po obnovení místní dostupnosti se připojte znovu.

Tlačítkem s tužkou (**Rename device**) nastavíte místní název. **Use app name** obnoví název hlášený StbEmu. Toto přejmenování nemění název samotného StbEmu.

Tlačítko koše (**Remove device**) vyžaduje potvrzení. Odstraní uložené připojení a párování z tohoto telefonu, zachová zálohy a ve StbEmu nic nezmění. Odebrané zařízení se při vyhledávání automaticky znovu neobjeví. Pro opětovné přidání použijte **Add by IP address** a znovu je spárujte.
