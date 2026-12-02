---
title: Távirányítás
sidebar_label: Távirányítás
---

# Távirányítás {/* #remote-control */}

Nyisson meg egy csatlakoztatott eszközt, és válassza a **Remote control** lehetőséget. A művelet csak akkor jelenik meg, ha az eszköz támogatja az engedélyezett távoli bevitelt. Ezek a vezérlők a StbEmut és a portálját működtetik; elkülönülnek a [Legacy remote](../settings/common_settings.md#legacy-remote) részben ismertetett régebbi MAG távirányító-szolgáltatástól.

![Görgethető távirányító színes gombokkal és iránygombokkal](/img/companion/remote-control.png)

A normál művelethez koppintson egy gombra. Ahol támogatott, tartsa nyomva a hosszú művelethez vagy ismételt megnyomásokhoz. A nyomva tartás befejezéséhez engedje fel. Az elérhető gombok és a nyomva tartás viselkedése eszközfüggő; nem minden gomb támogatja az ismétlést. A többi vezérlőhöz, köztük a lejátszási, hangerő-, csatorna- és számgombokhoz görgessen.

Egyszerre csak egy gombművelet aktív. A távirányító oldalának vagy az alkalmazásnak az elhagyása, a kapcsolat vagy az engedély elvesztése megszakítja az aktív bevitelt. Újracsatlakozás után a távoli bevitel nem ismétlődik meg: csatlakozzon újra, és tudatosan nyomja meg ismét a gombot.

## A visszajelzések értelmezése {/* #read-the-feedback */}

A megnyomás vagy nyomva tartás helyi visszajelzése azt jelzi, hogy a Companion felismerte a mozdulatot. Az **Awaiting device confirmation** azt jelenti, hogy az eredmény még függőben van. A **Device accepted input** azt igazolja, hogy a StbEmu elfogadta a bevitelt, nem azt, hogy a csatorna- vagy portálművelet feltétlenül befejeződött.

**Input target unavailable** esetén ellenőrizze a kapcsolatot. **Authorization expired. Pair again.** esetén jelenítsen meg új kódot a StbEmuban, és adja meg a Companionben. Ha egy művelet már nem támogatott, ne használja tovább, és ellenőrizze az elérhető vezérlőket. Ha a bevitel továbbra sem érhető el, csatlakozzon újra.

A távirányító rezgését a **Settings > Interface > Remote control haptic feedback** alatt módosíthatja. Ez független a **UI haptic feedback** beállítástól; a látható visszajelzés kikapcsolt rezgés mellett is elérhető.
