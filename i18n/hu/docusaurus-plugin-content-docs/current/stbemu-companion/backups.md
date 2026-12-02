---
title: Biztonsági mentés és visszaállítás
sidebar_label: Biztonsági mentés és visszaállítás
---

# Biztonsági mentés és visszaállítás {/* #backups-and-restore */}

A Companion **Backups** mentéstára az elkészült StbEmu JSON-mentéseket privát módon tárolja a telefonján vagy táblagépén. A mentett fájlok offline is elérhetők. Ez a tár elkülönül az [Android-rendszermentéstől](system-backup.md), amely a Companion saját állapotát védi.

![Mentéstár és eszközmentés létrehozása](/img/companion/backup-library.png)

## Fájlok mentése és kezelése {/* #save-and-manage-files */}

- **Create backup:** nyissa meg egy csatlakoztatott, párosított eszköz **Create backup** műveletét, adja meg a **Backup name** értékét, és válassza a **Create backup** lehetőséget. Várja meg a **Backup saved** üzenetet.
- **Import backup:** nyissa meg a **Backups** részt az alkalmazás menüjéből, válassza az **Import backup** lehetőséget, majd egy StbEmu JSON-fájlt. A helyi importáláshoz, exportáláshoz és megosztáshoz nincs szükség csatlakoztatott StbEmu-eszközre.
- **Export JSON:** válassza ezt a műveletet a mentés tárbeli bejegyzésénél, majd adjon meg egy külső célt.
- **Share JSON:** válassza ezt a műveletet a mentés tárbeli bejegyzésénél az Android megosztási paneljének megnyitásához. A panel megnyitása nem igazolja a kiválasztott alkalmazásnak történő kézbesítést.
- **Delete local backup:** erősítse meg az adott helyi példány törlését. A forrás StbEmu-eszköz nem változik.

A JSON-fájl méretkorlátja **16 MiB (16 777 216 bájt)**. Az importált fájlokat az alkalmazás ellenőrzi, és eredeti bájtjaikat megőrzi. Az importált fájl **Source device unknown** jelölést kap; az épség ellenőrzése nem állapítja meg a létrehozó személyét. Sikertelen külső exportálás esetén hiányos célfájl maradhat vissza, miközben a meglévő helyi mentések megmaradnak.

:::note
A mentési fájlok jelszavakat, portáladatokat és eszközazonosítókat tartalmazhatnak. Az exportálás és megosztás megőrzi ezeket az értékeket; ennek megfelelően válasszon célt vagy címzettet.
:::

## Mentés visszaállítása {/* #restore-a-backup */}

1. Válassza a **Restore backup** lehetőséget egy tárbeli bejegyzésből vagy egy eszköz műveleti oldaláról.
2. Válassza ki a **Destination device**, **Backup to restore** és egy támogatott **Restore mode** értékét.
3. Válassza a **Review restore** lehetőséget. Ellenőrizze a hozzáadott, felülírt és eltávolított profilokat; a **Changed settings** rész tartalmát; a távirányító-kiosztásokat; a kihagyott helyi metaadatokat; valamint a nem kompatibilis vagy zárolt mezőket.
4. Jelölje be a megerősítő jelölőnégyzetet, majd válassza az **Apply restore** lehetőséget.

![A Merge működését bemutató visszaállítási képernyő](/img/companion/restore.png)

A **Merge** felülírja az egyező UUID-jű profilokat, új profilokat ad hozzá, és megtartja a csak a célon létező profilokat. A **Replace all** emellett eltávolítja azokat a célprofilokat, amelyek a mentésben nem szerepelnek. Az egyeztetés azonosítók, nem profilnevek alapján történik. Mindkét mód visszaállítja a hordozható alkalmazásbeállításokat és távirányító-kiosztásokat. A cél helyi metaadatai, például a helyi sorazonosítók, az alkalmazásverzió és a frissítési könyvtár kimaradnak.

:::warning
Alkalmazás előtt ellenőrizzen minden felülírást és eltávolítást. A Replace all lecseréli a teljes profilkészletet; nem arra szolgál, hogy csak kiválasztott profilokat adjon hozzá. Szelektív másoláshoz használja a [profilátvitelt](transferring-profiles.md).
:::

## Eredmények és a mentett beállítások alkalmazása {/* #results-and-applying-saved-settings */}

Lejárt előnézet esetén a **Start a new attempt** művelet és új ellenőrzés szükséges. Bizonytalan kimenetelnél ellenőrizze a [művelet eredményét](profiles.md#operation-results), mielőtt megismétli a visszaállítást. A helyreállítás akkor is lekérdezheti a célt, ha az eredeti mentés már nem érhető el.

A mentett beállítások és a futás közbeni hatások elkülönülnek. Módosítás esetén a virtuális távirányító beállításai a StbEmu következő normál szüneteltetése/folytatása során lépnek életbe, a gyorsítótár méretéhez a StbEmu-folyamat újraindítása szükséges, a nyelvváltás pedig újra létrehozhatja az alkalmazás aktivitását. Az UPnP-kompatibilitási jelző újraindítás után sem kapcsolja át az aktuális UPnP-futást. A **Check result** nem próbálja újra ezeket a futás közbeni frissítéseket.
