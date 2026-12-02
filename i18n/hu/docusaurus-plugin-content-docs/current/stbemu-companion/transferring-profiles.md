---
title: Profilok és beállítások átvitele
sidebar_label: Profilátvitel
---

# Profilok és beállítások átvitele {/* #transferring-profiles-and-settings */}

Átvitellel a kiválasztott tartalmat közvetlenül két különböző, párosított StbEmu-telepítés között másolhatja. Mindkettőnek csatlakoznia kell, és támogatnia kell a kiválasztott forrás- és célműveleteket. Azonos telepítésen belüli másoláshoz használja a [Copy profile > This device](profiles.md#copy-a-profile) lehetőséget.

![Kompatibilis célra váró átviteli képernyő](/img/companion/transfer.png)

## Kiválasztás és ellenőrzés {/* #select-and-review */}

1. Nyissa meg a forráseszközt, és válassza a **Transfer to another device** lehetőséget.
2. Válassza ki a **Destination device** értékét. Ha nincs elérhető cél, térjen vissza a **Devices** részhez, csatlakoztasson egy másik párosított eszközt, és próbálja újra.
3. Válassza ki az **Application settings and remote mappings** lehetőséget, a profilokat vagy mindkettőt. A profiloknál válasszon a **Do not copy profiles**, **All profiles** vagy **Choose individual profiles** közül. Legalább egy kategóriát ki kell választani.
4. Válassza a **Review transfer** lehetőséget. Ellenőrizze az új profilokat, a beállításváltozásokat, a távirányító-kiosztások hatásait, az aktív profil változásait, a kihagyásokat és az inkompatibilitásokat.
5. Jelölje be az **I confirm these changes** lehetőséget, majd válassza a **Confirm transfer** műveletet.

Az egyenkénti kijelöléshez a forrásprofilok teljes, aktuális listája szükséges. Ha egy kiválasztott profil eltűnik, a **Refresh** segítségével ellenőrizze a listát, majd külön törölje a továbbra is hiányzó profilok kijelölését. A frissítés nem távolít el vagy helyettesít észrevétlenül kijelölt profilokat.

## Mi változik? {/* #what-changes */}

Az átvitt profilok új másolatok, új céloldali azonosítókkal. A cél meglévő profiljai megmaradnak. A MAC-címek, sorozatszámok, eszközazonosítók és egyéb profilértékek megőrződnek, ezért a másolás nem hoz létre új előfizetést vagy szolgáltatói engedélyt. Ebben a folyamatban nincs **Merge**/**Replace all** választás; ezek a módok a [mentések visszaállításához](backups.md#restore-a-backup) tartoznak.

A csak profilokat átvivő művelet megtartja a cél alkalmazásbeállításait, távirányító-kiosztásait és aktív kijelölését. A csak beállításokat átvivő művelet megtartja a cél profiljait és aktív kijelölését. Mindkettő másolásakor a forrás aktív profilja csak akkor válik aktívvá az új másolatán keresztül, ha a profil szerepel az átvitelben; egyébként a cél aktív kijelölése megmarad.

Az alkalmazásbeállítások a StbEmu hordozható beállításait és távirányító-gombkiosztásait tartalmazzák, a Companion nyelvét/témáját, párosítási engedélyeit, szolgáltatásazonosítóját és műveleti előzményeit nem. A nem támogatott értékeket az alkalmazás jelzi, nem dobja el észrevétlenül. Megerősítés előtt ellenőrizze a jelszóval kapcsolatos és egyéb felülírt beállításokat. Egyes mentett beállítások a StbEmu életciklusának változását vagy újraindítást igényelnek; lásd a [mentett beállítások alkalmazását](backups.md#results-and-applying-saved-settings).

Miután a Companion jelzi a forráspillanatkép ellenőrzését, az adott próbálkozás akkor is folytatható, ha a forrás lecsatlakozik. Az átvitel nem hoz létre állandó bejegyzést a mentéstárban. Bizonytalan eredmény vagy megszakítás esetén használja a [műveletek eredményeit](profiles.md#operation-results).
