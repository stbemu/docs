---
title: Android-rendszermentés
sidebar_label: Android-rendszermentés
---

# Android-rendszermentés {/* #android-system-backup */}

Nyissa meg a **Settings > Backups > System backup** részt. Sikeres Android-visszaállítás után a rendszermentés visszaállíthatja a Companion beállításait, mentett eszközeit és neveit, az ellenőrzött bizalmi adatokat és a még érvényes párosítási hitelesítő adatokat. Ez elkülönül egy [StbEmu JSON-mentés](backups.md) párosított eszközre történő visszaállításától.

## Helyi archívumok bevonása {/* #include-local-archives */}

Az **Include local archives** alapértelmezés szerint engedélyezett. A jövőbeli rendszermentésekbe bevonja a helyi tár alkalmas, befejezett StbEmu-mentéseit. Kikapcsolásakor a helyi fájlok, a Companion beállításai és eszközei megmaradnak, de az archívumok kimaradnak a jövőbeli mentésekből. A korábbi felhős tartalmat nem törli.

Az oldal a kijelölt tartalom becsült méretét mutatja. Új méréshez használja a **Refresh estimate** lehetőséget, az Android mentési konfigurációjának ellenőrzéséhez az **Open Android settings**, a fájlok saját kezű exportálásához pedig az **Open archive library / manual export** lehetőséget.

## Elérhetőség és korlátok {/* #availability-and-limits */}

A rendszermentéshez **Android 9 vagy újabb** szükséges, bár maga a Companion az Android 8-at is támogatja. A titkosított felhőmentéshez támogatott fiók, biztonságos képernyőzár és az Android kliensoldali titkosítása is kell. Az ütemezést, az átviteli módok alkalmasságát és a visszaállítás elérhetőségét az Android szabályozza.

A névleges felhős keret **25 MiB**; a ténylegesen elérhető kvóta ennél kisebb is lehet. Az eszközök közötti **256 MiB** korlát alkalmazáskorlát, nem az átviteli kapacitásra tett ígéret. Ha a teljes kijelölés túl nagy, hagyja ki a helyi archívumokat, vagy exportálja őket kézzel. A Companion nem menti észrevétlenül csak a kijelölés egy részét.

A becslés vagy a helyi előkészítés üzenete nem igazolja, hogy az Android felhőmentést tárolt. A nem elérhető becslés nem nulla méretű mentést jelent. Ha az oldal szerint a mentés le van tiltva vagy nem támogatott, használja az archívumok kézi exportálását; ne feltételezze, hogy az adatok védettek.

## Miután az Android visszaállította a Companiont {/* #after-android-restores-companion */}

A visszaállított eszközöket ellenőrizni kell, mielőtt csatlakoztatottként jelennek meg. A még engedélyezett párosítási hitelesítő adatok új párosítás nélkül is lehetővé tehetik az újracsatlakozást, de a visszaállítás nem vonhatja vissza a StbEmuban történt hozzáférés-visszavonást. A visszaállított példányok ugyanazokat az engedélyeket használják; egy engedély visszavonása ezeket a példányokat is érinti.

A tár a ténylegesen visszaállított, befejezett archívumfájlokat sorolja fel. A metaadat önmagában nem hozza létre újra a hiányzó fájlokat. A befejezetlen műveletet az alkalmazás nem küldi el automatikusan újra; csatlakozzon újra, és ahol elérhető, ellenőrizze a [műveletek eredményeit](profiles.md#operation-results).
