---
id: faq
title: Časté otázky
sidebar_label: Časté otázky
---

import FAQ from '@site/src/components/FAQ';

# Časté otázky {/* #faq */}

<FAQ id="google-play-pay-again" question="Zaplatil som za StbEmu Pro v Google Play, ale nemôžem ho stiahnuť. Google Play žiada opätovnú platbu">
    Ide o známy problém Google Play. Počkajte až 24 hodín, kým Google Play spracuje platbu a aktualizuje údaje vo vašich zariadeniach.
    Môžete tiež otvoriť webový prehliadač v počítači alebo mobilnom zariadení, prejsť na [Google Play](https://play.google.com/store),
    nájsť StbEmu Pro ([priamy odkaz](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro))
    a nainštalovať ho na svoje zariadenia na diaľku.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Aplikácia pri zmene kanálov obnovuje úroveň hlasitosti">
    Ide o známy problém na niektorých zariadeniach Sony, Philips a Xiaomi. Môže sa vyskytnúť aj na iných zariadeniach.

    Na jeho vyriešenie nastavte aplikáciu tak, aby používala systémovú (globálnu) hlasitosť:
    prejdite do [Settings](settings/index.md) > [Common settings](settings/common_settings.md) a zapnite ***Always use system volume level***.
    Znova načítajte aktívny portál z ponuky aplikácie, aby sa zmeny prejavili.
</FAQ>

<FAQ id="customize-portal-ui" question="Ako si môžem prispôsobiť rozhranie portálu? Nepáčia sa mi farby alebo ikony">
    Portály sú hostované na serveroch vášho poskytovateľa IPTV. Rozhranie si môžete prispôsobiť iba vtedy, ak poskytovateľ túto možnosť ponúka.
    Väčšina portálov prispôsobenie rozhrania nepodporuje, takže ich vzhľad môže zmeniť iba poskytovateľ IPTV.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="Kanály po opätovnom načítaní portálu miznú z obľúbených alebo ich nemôžem preusporiadať">
    Všetky zoznamy kanálov vrátane obľúbených sú uložené na serveroch vášho poskytovateľa IPTV. Ak aplikácia nenačíta obľúbené kanály
    alebo ich načíta v nesprávnom poradí, poskytovateľ IPTV nenakonfiguroval portál správne.
    Tento problém môže vyriešiť iba váš poskytovateľ.
</FAQ>

<FAQ id="channels-buffer" question="Kanály sa počas prehrávania často načítavajú do vyrovnávacej pamäte">
    Časté načítavanie do vyrovnávacej pamäte zvyčajne znamená, že vaše sieťové pripojenie alebo pripojenie poskytovateľa IPTV nie je dostatočne spoľahlivé alebo rýchle
    na streamovanie videa do zariadenia. Ak ste si istí, že vaše pripojenie funguje správne, nahláste problém poskytovateľovi IPTV.
</FAQ>

<FAQ id="m3u-support" question="Podporuje aplikácia zoznamy M3U?">
    StbEmu nepodporuje zoznamy M3U ani iné zoznamy na prehrávanie. Podporuje iba portály určené pre boxy MAG.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="V aplikácii nemôžem vytvoriť ani obnoviť zálohu">
    Táto funkcia v súčasnosti funguje správne iba v Androide 10 a staršom. Od Androidu 11 môžu aplikácie predvolene čítať a zapisovať súbory
    iba vo vlastných priečinkoch. Aplikácie môžu požiadať o oprávnenie na prístup k iným priečinkom, ale na niektorých zariadeniach
    Android TV a set-top boxoch (STB) to nefunguje. Základné problémy nebudú opravené:
    [1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

    Ak sa problém týka vášho zariadenia, nebudete na ňom môcť vytvárať ani obnovovať zálohy.
</FAQ>
