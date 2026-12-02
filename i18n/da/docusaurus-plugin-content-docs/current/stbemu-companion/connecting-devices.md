---
title: Tilslutning af enheder
sidebar_label: Tilslutning af enheder
---

# Tilslutning af enheder {/* #connecting-devices */}

## Find StbEmu {/* #discover-stbemu */}

1. Forbind telefonen eller tabletten og StbEmu-enheden til samme tilgængelige lokale netværk.
2. Åbn **Settings > Companion** i StbEmu, og aktivér tjenesten. Se [StbEmus Companion-indstillinger](../settings/companion.md).
3. Åbn siden **Devices** i Companion. Bekræftede enheder vises som gemte kort. Åbn kortet for den StbEmu-installation, du vil administrere.

![Enhedssiden søger på det lokale netværk](/img/companion/devices-empty.png)

Hvis der ikke vises noget, skal du kontrollere, at Companion-adgang er aktiveret i StbEmu, og at Android tillader adgang til lokalnetværket. Vælg **Retry**, eller forbind manuelt.

### Tilføj en adresse manuelt {/* #add-an-address-manually */}

Vælg **Add by IP address**. Indtast den **IPv4 or IPv6 address** og port, der vises i StbEmu, og vælg **Connect**. Tom port bruger **10000**. Indtast en IP-adresse, ikke en webadresse eller et værtsnavn. Manuel indtastning omgår ikke bekræftelse eller parring. Enheder med en gyldig gemt parring kan forbinde igen uden ny kode.

![Gemt enhed afventer parring](/img/companion/devices-saved.png)

## Par en enhed {/* #pair-a-device */}

1. Start parring under **Settings > Companion** i StbEmu for at vise en kode.
2. Indtast koden i **Eight-digit pairing code** på enhedens handlingsside i Companion.
3. Vælg **Pair device**, og vent på **Connected**.

![Indtastning af parringskode](/img/companion/pairing.png)

Vis en ny kode i StbEmu, hvis koden udløber. Vent før næste forsøg, hvis antallet af forsøg er begrænset. Parringen gemmes til senere forbindelser, så længe StbEmu godkender den. Tilbagekaldelse i StbEmu forhindrer også brug af den gemte tilladelse.

## Forbind igen, omdøb eller fjern {/* #reconnect-rename-or-remove */}

**Disconnect** lukker forbindelsen og bevarer den gemte enhed. Åbn kortet, og vælg **Connect** for at forbinde igen. Netværksændringer kan afbryde forbindelser; forbind igen, når lokal adgang er tilbage.

Brug blyantsknappen (**Rename device**) til at vælge et lokalt navn. **Use app name** gendanner navnet fra StbEmu. Omdøbning her ændrer ikke navnet i selve StbEmu.

Papirkurven (**Remove device**) beder om bekræftelse. Den fjerner den gemte forbindelse og parring fra telefonen, bevarer sikkerhedskopier og ændrer intet i StbEmu. En fjernet enhed dukker ikke automatisk op via søgning. Tilføj den igen med **Add by IP address**, og par igen.
