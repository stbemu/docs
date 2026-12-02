---
title: Eszközök csatlakoztatása
sidebar_label: Eszközök csatlakoztatása
---

# Eszközök csatlakoztatása {/* #connecting-devices */}

## A StbEmu felderítése {/* #discover-stbemu */}

1. Csatlakoztassa a telefonját vagy táblagépét és a StbEmu-eszközt ugyanahhoz az elérhető helyi hálózathoz.
2. A StbEmuban nyissa meg a **Settings > Companion** részt, és engedélyezze a szolgáltatást. Lásd a [StbEmu Companion-beállításait](../settings/companion.md).
3. Nyissa meg a Companion **Devices** oldalát. Az ellenőrzött eszközök mentett kártyaként jelennek meg. Nyissa meg a kezelni kívánt StbEmu-telepítés kártyáját.

![A helyi hálózatot kereső eszközoldal](/img/companion/devices-empty.png)

Ha semmi nem jelenik meg, ellenőrizze, hogy a StbEmuban engedélyezett-e a Companion-hozzáférés, és az Android engedélyezi-e a helyi hálózat elérését. Válassza a **Retry** lehetőséget, vagy csatlakozzon kézzel.

### Cím kézi hozzáadása {/* #add-an-address-manually */}

Válassza az **Add by IP address** lehetőséget. Adja meg a StbEmuban látható **IPv4 or IPv6 address** címet és portot, majd válassza a **Connect** lehetőséget. Üres portmező esetén az alkalmazás **10000**-et használ. IP-címet adjon meg, ne webhely-URL-t vagy gépnevet. A kézi bevitel nem kerüli meg az ellenőrzést vagy a párosítást. Érvényes mentett párosítással az eszközök új kód megadása nélkül is újracsatlakozhatnak.

![Párosításra váró mentett eszköz](/img/companion/devices-saved.png)

## Eszköz párosítása {/* #pair-a-device */}

1. A StbEmu **Settings > Companion** részében indítsa el a párosítást a kód megjelenítéséhez.
2. A Companion eszközműveleti oldalán írja be a kódot az **Eight-digit pairing code** mezőbe.
3. Válassza a **Pair device** lehetőséget, és várja meg a **Connected** állapotot.

![Párosítási kód megadása](/img/companion/pairing.png)

Ha a kód lejár, jelenítsen meg újat a StbEmuban. Ha a próbálkozások gyakorisága korlátozott, várjon az újabb próbálkozás előtt. A párosítás megmarad a későbbi kapcsolatokhoz, amíg a StbEmu engedélyezi. A hozzáférés StbEmuban történő visszavonása a mentett engedély használatát is megakadályozza.

## Újracsatlakozás, átnevezés és eltávolítás {/* #reconnect-rename-or-remove */}

A **Disconnect** lezárja a kapcsolatot, és megtartja a mentett eszközt. Újracsatlakozáshoz nyissa meg a kártyáját, és válassza a **Connect** lehetőséget. A hálózat változása megszakíthatja a kapcsolatokat; a helyi kapcsolat helyreállása után csatlakozzon újra.

A ceruzagombbal (**Rename device**) helyi nevet adhat meg. A **Use app name** visszaállítja a StbEmu által közölt nevet. Az itteni átnevezés magát a StbEmut nem nevezi át.

A kuka gomb (**Remove device**) megerősítést kér. Eltávolítja a mentett kapcsolatot és a párosítást erről a telefonról, megtartja a mentési fájlokat, és semmit nem módosít a StbEmuban. Az eltávolított eszköz nem jelenik meg újra automatikusan a felderítés során. Újbóli hozzáadásához használja az **Add by IP address** lehetőséget, és párosítsa újra.
