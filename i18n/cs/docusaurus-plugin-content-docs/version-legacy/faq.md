---
id: faq
title: Časté dotazy
sidebar_label: Časté dotazy
---

import FAQ from '@site/src/components/FAQ';

# Časté dotazy {/* #faq */}

<FAQ id="google-play-pay-again" question="Zaplatil jsem za StbEmu Pro na Google Play, ale nemohu aplikaci stáhnout. Google Play požaduje další platbu">
    Jde o známý problém Google Play. Zpracování platby a aktualizace údajů na vašich zařízeních může službě Google Play trvat až 24 hodin.
    Můžete také otevřít webový prohlížeč na počítači nebo mobilním zařízení, přejít na [Google Play](https://play.google.com/store),
    vyhledat StbEmu Pro ([přímý odkaz](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro))
    a nainstalovat aplikaci na svá zařízení vzdáleně.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Aplikace při přepínání kanálů obnovuje výchozí hlasitost">
    Jde o známý problém některých zařízení Sony, Philips a Xiaomi. Může se projevit i na jiných zařízeních.

    Řešením je nastavit aplikaci tak, aby používala systémovou (globální) hlasitost:
    přejděte do [Settings](settings/index.md) > [Common settings](settings/common_settings.md) a zapněte ***Always use system volume level***.
    Aby se změny projevily, z nabídky aplikace znovu načtěte aktivní portál.
</FAQ>

<FAQ id="customize-portal-ui" question="Jak mohu upravit rozhraní portálu? Nelíbí se mi barvy nebo ikony">
    Portály jsou hostovány na serverech vašeho poskytovatele IPTV. Rozhraní můžete upravit pouze tehdy, pokud to poskytovatel umožňuje.
    Většina portálů úpravy rozhraní nepodporuje, takže jejich vzhled může měnit pouze poskytovatel IPTV.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="Po opětovném načtení portálu kanály mizí z oblíbených nebo nelze změnit jejich pořadí">
    Všechny seznamy kanálů včetně oblíbených jsou uloženy na serverech vašeho poskytovatele IPTV. Pokud aplikace oblíbené nenačte
    nebo je načte v nesprávném pořadí, poskytovatel IPTV portál nenakonfiguroval správně.
    Tento problém může vyřešit pouze váš poskytovatel.
</FAQ>

<FAQ id="channels-buffer" question="Kanály se při přehrávání často načítají do vyrovnávací paměti">
    Časté načítání do vyrovnávací paměti obvykle znamená, že vaše síťové připojení nebo připojení poskytovatele IPTV není dostatečně spolehlivé či rychlé
    pro streamování videa do vašeho zařízení. Pokud vaše připojení určitě funguje správně, oznamte problém poskytovateli IPTV.
</FAQ>

<FAQ id="m3u-support" question="Podporuje aplikace seznamy M3U?">
    StbEmu nepodporuje M3U ani jiné playlisty. Podporuje pouze portály určené pro boxy MAG.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="V aplikaci nemohu vytvořit ani obnovit zálohu">
    Tato funkce nyní správně funguje pouze na Androidu 10 a starším. Od Androidu 11 mohou aplikace ve výchozím stavu číst a zapisovat soubory
    jen ve vlastních složkách. Mohou požádat o oprávnění k přístupu do jiných složek, ale na některých
    zařízeních Android TV a set-top boxech (STB) to nefunguje. Příslušné systémové chyby nebudou opraveny:
    [1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

    Pokud se problém týká vašeho zařízení, nebude na něm možné zálohy vytvářet ani obnovovat.
</FAQ>
