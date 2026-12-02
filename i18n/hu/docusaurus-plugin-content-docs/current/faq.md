---
id: faq
title: Gyakori kérdések
sidebar_label: Gyakori kérdések
---

import FAQ from '@site/src/components/FAQ';

# Gyakori kérdések {/* #faq */}

<FAQ id="google-play-pay-again" question="Kifizettem a StbEmu Pro alkalmazást a Google Playen, de nem tudom letölteni. A Google Play ismét fizetést kér">
    Ez a Google Play ismert hibája. Akár 24 órába is telhet, mire a Google Play feldolgozza a fizetést és frissíti az adatokat az eszközein.
    Számítógépe vagy mobileszköze böngészőjében is megnyithatja a [Google Playt](https://play.google.com/store),
    megkeresheti a StbEmu Pro alkalmazást ([közvetlen hivatkozás](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro)),
    és távolról telepítheti az eszközeire.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Az alkalmazás csatornaváltáskor visszaállítja a hangerőt">
    Ez egyes Sony, Philips és Xiaomi eszközökön ismert hiba. Más eszközöket is érinthet.

    Megoldásként állítsa be az alkalmazást a rendszer (globális) hangerejének használatára:
    nyissa meg a [Settings](/settings) > [Playback & behavior](/settings/common-settings#playback--behavior) részt, és engedélyezze az ***Always use system volume level*** beállítást.
    A módosítások érvényesítéséhez töltse újra az aktív portált az alkalmazás menüjéből.
</FAQ>

<FAQ id="customize-portal-ui" question="Hogyan szabhatom testre a portál felületét? Nem tetszenek a színek vagy az ikonok">
    A portálok az IPTV-szolgáltató szerverein működnek. A felületet csak akkor szabhatja testre, ha a szolgáltató biztosít ilyen lehetőséget.
    A legtöbb portál nem támogatja a felület testreszabását, ezért megjelenésüket csak az IPTV-szolgáltató módosíthatja.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="A portál újratöltésekor eltűnnek csatornák a kedvencek közül, vagy nem tudom átrendezni őket">
    Minden csatornalista, így a kedvencek is, az IPTV-szolgáltató szerverein található. Ha az alkalmazás nem tölti be a kedvenceket,
    vagy helytelen sorrendben tölti be őket, az IPTV-szolgáltató hibásan állította be a portált.
    Ezt csak a szolgáltató tudja kijavítani.
</FAQ>

<FAQ id="channels-buffer" question="Lejátszás közben gyakran pufferelnek a csatornák">
    A gyakori pufferelés általában azt jelzi, hogy az Ön vagy az IPTV-szolgáltató hálózati kapcsolata nem elég megbízható vagy gyors
    a videó továbbításához. Ha biztos abban, hogy saját kapcsolata megfelelően működik, jelezze a hibát az IPTV-szolgáltatónak.
</FAQ>

<FAQ id="m3u-support" question="Támogatja az alkalmazás az M3U lejátszási listákat?">
    A StbEmu nem támogat M3U vagy egyéb lejátszási listákat. Csak MAG készülékekhez tervezett portálokat támogat.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="Nem tudok biztonsági mentést létrehozni vagy visszaállítani az alkalmazásban">
    Az áttervezett Settings felületen nyissa meg a [Backup & restore](/settings/backup-restore) részt, és az Android dokumentumválasztójával válasszon fájlt vagy mentési helyet.
    Ha nem érhető el dokumentumválasztó, az alkalmazás a hozzáférhető mentési mappákat és saját fájlböngészőjét használja.
    Ellenőrizze az eszköz jogosultságait és a kiválasztott fájl elérhetőségét. Visszaállítás előtt nézze át a mentés nevét és a profilok számát, majd erősítse meg a műveletet.

A [StbEmu Companion](stbemu-companion/backups.md) alkalmazással is létrehozhat vagy visszaállíthat mentést egy kompatibilis, párosított StbEmu-eszközön.

</FAQ>
