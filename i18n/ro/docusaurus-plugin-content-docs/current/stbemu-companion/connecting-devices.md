---
title: Conectarea dispozitivelor
sidebar_label: Conectarea dispozitivelor
---

# Conectarea dispozitivelor {/* #connecting-devices */}

## Descoperirea StbEmu {/* #discover-stbemu */}

1. Conectați telefonul sau tableta și dispozitivul StbEmu la aceeași rețea locală accesibilă.
2. În StbEmu, deschideți **Settings > Companion** și activați serviciul. Consultați [setările Companion din StbEmu](../settings/companion.md).
3. Deschideți pagina **Devices** din Companion. Dispozitivele verificate apar sub formă de carduri salvate. Deschideți cardul instalării StbEmu pe care doriți să o gestionați.

![Pagina Devices caută în rețeaua locală](/img/companion/devices-empty.png)

Dacă nu apare nimic, verificați dacă accesul Companion este activat în StbEmu și dacă Android permite accesul la rețeaua locală. Selectați **Retry** sau conectați-vă manual.

### Adăugarea manuală a unei adrese {/* #add-an-address-manually */}

Selectați **Add by IP address**. Introduceți **IPv4 or IPv6 address** și portul afișate în StbEmu, apoi selectați **Connect**. Dacă lăsați portul gol, se utilizează **10000**. Introduceți o adresă IP, nu o adresă URL de site sau un nume de gazdă. Introducerea manuală nu ocolește verificarea sau asocierea. Dispozitivele cu o asociere salvată validă se pot reconecta fără un cod nou.

![Dispozitiv salvat care așteaptă asocierea](/img/companion/devices-saved.png)

## Asocierea unui dispozitiv {/* #pair-a-device */}

1. În **Settings > Companion** din StbEmu, porniți asocierea pentru a afișa un cod.
2. Pe pagina acțiunilor dispozitivului din Companion, introduceți codul în **Eight-digit pairing code**.
3. Selectați **Pair device** și așteptați **Connected**.

![Introducerea unui cod de asociere](/img/companion/pairing.png)

Dacă expiră codul, afișați unul nou în StbEmu. Dacă numărul încercărilor este limitat, așteptați înainte de a încerca din nou. Asocierea este salvată pentru conexiuni ulterioare cât timp StbEmu continuă să o autorizeze. Revocarea accesului în StbEmu împiedică și utilizarea autorizației salvate.

## Reconectarea, redenumirea sau eliminarea {/* #reconnect-rename-or-remove */}

**Disconnect** închide conexiunea și păstrează dispozitivul salvat. Pentru reconectare, deschideți cardul și selectați **Connect**. O schimbare a rețelei poate întrerupe conexiunile; reconectați-vă după restabilirea conectivității locale.

Utilizați butonul creion (**Rename device**) pentru a stabili un nume local. **Use app name** restabilește numele raportat de StbEmu. Redenumirea de aici nu redenumește aplicația StbEmu însăși.

Butonul coș de gunoi (**Remove device**) solicită confirmare. Elimină conexiunea și asocierea salvate de pe acest telefon, păstrează fișierele copiilor de siguranță și nu schimbă nimic în StbEmu. Dispozitivul eliminat nu va reapărea automat prin descoperire. Pentru a-l adăuga din nou, utilizați **Add by IP address** și asociați-l din nou.
