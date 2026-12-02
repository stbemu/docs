---
title: Systémové zálohování Androidu
sidebar_label: Systémové zálohování Androidu
---

# Systémové zálohování Androidu {/* #android-system-backup */}

Otevřete **Settings > Backups > System backup**. Po úspěšném obnovení Androidu může systémové zálohování obnovit předvolby Companion, uložená zařízení a jejich názvy, ověřenou důvěru a dosud platné párovací údaje. Jde o jinou funkci než obnovení [zálohy StbEmu JSON](backups.md) do spárovaného zařízení.

## Zahrnutí místních archivů {/* #include-local-archives */}

**Include local archives** je ve výchozím stavu zapnuté. Zahrnuje způsobilé dokončené zálohy StbEmu z místní knihovny do budoucích systémových záloh. Vypnutí zachová místní soubory a nastavení i zařízení Companion, ale vynechá archivy z budoucích záloh. Starší obsah v cloudu nemaže.

Stránka ukazuje odhad velikosti výběru. Pomocí **Refresh estimate** jej přeměříte, **Open Android settings** otevře kontrolu konfigurace zálohování Androidu a **Open archive library / manual export** umožní ruční export souborů.

## Dostupnost a omezení {/* #availability-and-limits */}

Systémové zálohování vyžaduje **Android 9 nebo novější**, i když samotný Companion podporuje Android 8. Šifrovaná cloudová záloha navíc potřebuje podporovaný účet, bezpečný zámek obrazovky a klientské šifrování Androidu. Plánování, způsobilost přenosu a dostupnost obnovení řídí Android.

Jmenovitý cloudový limit je **25 MiB**; skutečná dostupná kvóta může být nižší. Limit **256 MiB** pro přenos mezi zařízeními je omezením aplikace, nikoli příslibem kapacity přenosu. Je-li celý výběr příliš velký, vynechte místní archivy nebo je exportujte ručně. Companion nezálohuje bez upozornění jen část výběru.

Odhad ani zpráva o místní přípravě nepotvrzují, že Android uložil cloudovou zálohu. Nedostupný odhad neznamená zálohu nulové velikosti. Pokud stránka hlásí vypnuté nebo nepodporované zálohování, použijte ruční export archivů a nepředpokládejte, že jsou data chráněna.

## Po obnovení Companion Androidem {/* #after-android-restores-companion */}

Obnovená zařízení musí projít ověřením, než se zobrazí jako připojená. Dosud povolené párovací údaje umožní připojení bez nového párování, ale obnovení nemůže zvrátit odvolání přístupu ve StbEmu. Obnovené kopie sdílejí stejná oprávnění; jejich odvolání ovlivní i tyto kopie.

Knihovna uvádí dokončené archivní soubory, které byly skutečně obnoveny. Samotná metadata chybějící soubory nevytvoří. Nedokončená operace se automaticky znovu neodesílá; znovu se připojte a podle dostupnosti ověřte [výsledky operací](profiles.md#operation-results).
