---
title: Zálohování a obnovení
sidebar_label: Zálohování a obnovení
---

# Zálohování a obnovení {/* #backups-and-restore */}

Knihovna **Backups** v Companion soukromě ukládá dokončené zálohy StbEmu JSON v telefonu či tabletu. Uložené soubory zůstávají dostupné offline. Knihovna je oddělená od [systémového zálohování Androidu](system-backup.md), které chrání vlastní stav Companion.

![Knihovna záloh a vytváření zálohy zařízení](/img/companion/backup-library.png)

## Ukládání a správa souborů {/* #save-and-manage-files */}

- **Create backup:** otevřete akci **Create backup** připojeného spárovaného zařízení, zadejte **Backup name** a vyberte **Create backup**. Počkejte na **Backup saved**.
- **Import backup:** v nabídce aplikace otevřete **Backups**, vyberte **Import backup** a zvolte soubor StbEmu JSON. Místní import, export ani sdílení nevyžadují připojené zařízení StbEmu.
- **Export JSON:** vyberte tuto akci u položky zálohy v knihovně a zvolte externí cíl.
- **Share JSON:** vyberte tuto akci u položky zálohy v knihovně a otevře se sdílení Androidu. Samotné otevření nepotvrzuje doručení do vybrané aplikace.
- **Delete local backup:** potvrďte smazání této místní kopie. Zdrojové zařízení StbEmu se nezmění.

Limit JSON je **16 MiB (16 777 216 bajtů)**. Importované soubory se ověřují a zachovávají původní bajty. Importovaný soubor je označen **Source device unknown**; kontrola integrity neurčuje jeho autora. Neúspěšný externí export může zanechat neúplný cílový soubor, zatímco existující místní zálohy se zachovají.

:::note
Záložní soubory mohou obsahovat hesla, údaje portálů a identifikátory zařízení. Export a sdílení tyto hodnoty zachovávají; podle toho vybírejte cíl nebo příjemce.
:::

## Obnovení zálohy {/* #restore-a-backup */}

1. U položky knihovny nebo na stránce akcí zařízení vyberte **Restore backup**.
2. Vyberte **Destination device**, **Backup to restore** a podporovaný **Restore mode**.
3. Vyberte **Review restore**. Zkontrolujte přidávané, přepisované a odstraňované profily; **Changed settings**; přiřazení ovladače; vynechaná místní metadata a nekompatibilní či zamčená pole.
4. Zaškrtněte potvrzovací políčko a vyberte **Apply restore**.

![Obrazovka obnovení s režimem Merge](/img/companion/restore.png)

**Merge** přepisuje profily se shodnými UUID, přidává nové a zachovává profily existující pouze v cíli. **Replace all** navíc odstraňuje cílové profily, které v záloze chybějí. Porovnávají se identifikátory, nikoli názvy profilů. Oba režimy obnovují přenosná nastavení aplikace a přiřazení ovladače. Místní metadata cíle, například ID řádků, verze aplikace a adresář aktualizací, se vynechávají.

:::warning
Před použitím zkontrolujte každý přepis a odstranění. Replace all nahrazuje celou sadu profilů; neslouží k přidání pouze vybraných profilů. Pro výběrové kopírování použijte [přenos profilů](transferring-profiles.md).
:::

## Výsledky a použití uložených nastavení {/* #results-and-applying-saved-settings */}

Vypršelý náhled vyžaduje **Start a new attempt** a novou kontrolu. Při nejistém výsledku před opakováním obnovy zkontrolujte [výsledky operací](profiles.md#operation-results). Při zjišťování výsledku se lze dotázat cíle, i když původní záloha již není dostupná.

Uložená nastavení a účinky za běhu jsou oddělené. Změny virtuálního ovladače se projeví při příštím běžném pozastavení a obnovení StbEmu, velikost mezipaměti vyžaduje restart procesu StbEmu a změna jazyka může znovu vytvořit jeho aktivitu. Příznak kompatibility UPnP nepřepíná aktuální běhovou službu UPnP ani po restartu. **Check result** tyto aktualizace za běhu neopakuje.
