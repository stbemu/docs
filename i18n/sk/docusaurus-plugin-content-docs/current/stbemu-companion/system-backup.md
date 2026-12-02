---
title: Systémové zálohovanie Androidu
sidebar_label: Systémové zálohovanie Androidu
---

# Systémové zálohovanie Androidu {/* #android-system-backup */}

Otvorte **Settings > Backups > System backup**. Systémové zálohovanie Androidu môže po úspešnom obnovení Androidu obnoviť predvoľby Companion, uložené zariadenia a názvy, overenú dôveru a stále platné párovacie údaje. Je oddelené od obnovenia [zálohy StbEmu JSON](backups.md) do spárovaného zariadenia.

## Zahrnutie miestnych archívov {/* #include-local-archives */}

**Include local archives** je predvolene zapnuté. Do budúcich systémových záloh zahŕňa dokončené zálohy StbEmu z miestnej knižnice, ktoré spĺňajú podmienky. Vypnutím sa ponechajú miestne súbory aj nastavenia a zariadenia Companion, ale archívy sa vylúčia z budúcich záloh. Starší obsah v cloude sa neodstráni.

Stránka zobrazuje odhad veľkosti výberu. Pomocou **Refresh estimate** meranie zopakujete, **Open Android settings** otvorí konfiguráciu zálohovania Androidu a **Open archive library / manual export** umožní vlastný export súborov.

## Dostupnosť a obmedzenia {/* #availability-and-limits */}

Systémové zálohovanie vyžaduje **Android 9 alebo novší**, hoci samotný Companion podporuje Android 8. Šifrovaná cloudová záloha potrebuje aj podporovaný účet, bezpečné uzamknutie obrazovky a šifrovanie na strane klienta Androidu. Plánovanie, podmienky prenosu a dostupnosť obnovenia riadi Android.

Nominálny cloudový limit je **25 MiB**; skutočne dostupná kvóta môže byť nižšia. Limit **256 MiB** pri prenose medzi zariadeniami je obmedzenie aplikácie, nie záruka kapacity prenosu. Ak je celý výber príliš veľký, vylúčte miestne archívy alebo ich exportujte ručne. Companion nezálohuje potichu iba časť výberu.

Odhad ani správa o miestnej príprave nepotvrdzujú, že Android uložil cloudovú zálohu. Nedostupný odhad neznamená zálohu s nulovou veľkosťou. Ak stránka hlási vypnuté alebo nepodporované zálohovanie, použite ručný export archívov a nepredpokladajte, že údaje sú chránené.

## Po obnovení Companion systémom Android {/* #after-android-restores-companion */}

Obnovené zariadenia sa musia overiť pred zobrazením ako pripojené. Stále autorizované párovacie údaje umožňujú opätovné pripojenie bez nového párovania, ale obnovenie nemôže zrušiť odobratie prístupu v StbEmu. Obnovené kópie zdieľajú rovnaké oprávnenia; odobratie oprávnenia ovplyvní aj tieto kópie.

Knižnica uvádza dokončené archívne súbory, ktoré boli skutočne obnovené. Samotné metadáta nevytvoria chýbajúce súbory znova. Nedokončená operácia sa automaticky neodošle znova; pripojte sa a skontrolujte [výsledky operácií](profiles.md#operation-results), ak sú dostupné.
