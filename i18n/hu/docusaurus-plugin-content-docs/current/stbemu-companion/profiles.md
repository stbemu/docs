---
title: Profilok kezelése
sidebar_label: Profilok
---

# Profilok kezelése {/* #managing-profiles */}

Nyisson meg egy csatlakoztatott eszközt, és válassza a **Profiles** lehetőséget. A lista a profilneveket, azonosítókat (UUID-ket) és az elérhető portálcímeket mutatja. Válasszon profilt a beállításai megtekintéséhez. További oldalakhoz használja a **Load more**, friss adatokhoz a **Refresh** lehetőséget. A műveletek az eszköz által támogatott jogosultságoktól függenek.

## Létrehozás, szerkesztés és törlés {/* #create-edit-and-delete */}

- Válassza a listában a **Create profile** lehetőséget. A támogatott létrehozási mezők közé tartozik a **Name** és a **Portal URL**. Az érintetlen mezők a StbEmu alapértékeit használják.
- Nyisson meg egy profilt, és a támogatott, szerkeszthető mezők módosításához válassza az **Edit profile** lehetőséget. Csak a szerkesztett mezők változnak; az eszközön tárolt további beállítások megmaradnak.
- A törlés előkészítéséhez válassza a **Delete profile** lehetőséget. Megerősítés előtt ellenőrizze az aktív profil esetleges változását vagy a helyettesítő profilt.

Válassza a **Review changes** lehetőséget, nézze át az előnézetet és a figyelmeztetéseket, majd válassza a **Confirm changes** vagy **Confirm deletion** lehetőséget. Az első művelet nem menti vagy törli azonnal a profilt. A nem kompatibilis változtatások nem erősíthetők meg. Ha a profil vagy az elérhető mezők szerkesztés közben megváltoznak, frissítsen, és ellenőrizze őket újra.

A StbEmu profilmezőinek jelentéséről lásd az [STB-profilok](../settings/profiles.md) oldalt.

## Profil másolása {/* #copy-a-profile */}

Nyisson meg egy profilt, és válassza a **Copy profile** lehetőséget. Azonos eszközön történő másoláshoz válassza a **This device** lehetőséget, majd ellenőrizze és erősítse meg a módosításokat. A másolat új azonosítót kap; ne csak a neve alapján azonosítsa. Sikeres másolás után az **Edit copied profile**, ha elérhető, a visszakapott másolatot nyitja meg, nem az eredetit.

Másik alkalmas párosított eszköz választásakor az [átviteli útmutató folyamata](transferring-profiles.md) nyílik meg, a profilt már kijelölve.

## Műveletek eredményei {/* #operation-results */}

Ha a kapcsolat megszakad, vagy az eredmény bizonytalan, az újabb módosítás elindítása előtt nyissa meg az eszköz **Recent operation results** részét, és használja a **Check result** lehetőséget. Az eredményellenőrzés engedélyezett kapcsolatot igényel, és az eredeti műveletet kérdezi le; nem küldi el újra a változtatást. Ez az [átvitelekre](transferring-profiles.md) és a [mentések visszaállítására](backups.md) is vonatkozik.

Lejárt előnézet esetén új, kifejezett ellenőrzés szükséges. A megszakítás egybeeshet a mentéssel, ezért olvassa el a végeredményt; ne feltételezze, hogy a **Cancel operation** visszavonta a változtatásokat. A **Changes saved on the device** a tárolt adatokat igazolja; a futás közbeni frissítés még függőben lehet. Az eredményellenőrzés nem próbálja újra ezt a frissítést, és egy törölt másolt profil soha nem jön létre újra az előzményeinek ellenőrzésétől.
