---
title: Zálohovanie a obnovenie
sidebar_label: Zálohovanie a obnovenie
---

# Zálohovanie a obnovenie {/* #backups-and-restore */}

Knižnica **Backups** v Companion súkromne ukladá dokončené zálohy StbEmu JSON do telefónu alebo tabletu. Uložené súbory zostávajú dostupné aj bez pripojenia. Táto knižnica je oddelená od [systémového zálohovania Androidu](system-backup.md), ktoré chráni vlastný stav Companion.

![Knižnica záloh a vytváranie zálohy zariadenia](/img/companion/backup-library.png)

## Ukladanie a správa súborov {/* #save-and-manage-files */}

- **Create backup:** otvorte akciu **Create backup** pripojeného spárovaného zariadenia, zadajte **Backup name** a vyberte **Create backup**. Počkajte na **Backup saved**.
- **Import backup:** otvorte **Backups** z ponuky aplikácie, vyberte **Import backup** a zvoľte súbor StbEmu JSON. Miestny import, export ani zdieľanie nevyžadujú pripojené zariadenie StbEmu.
- **Export JSON:** vyberte túto akciu pri položke zálohy v knižnici a potom vyberte externý cieľ.
- **Share JSON:** vyberte túto akciu pri položke zálohy v knižnici na otvorenie panela zdieľania Androidu. Jeho otvorenie nepotvrdzuje doručenie do vybratej aplikácie.
- **Delete local backup:** potvrďte odstránenie danej miestnej kópie. Zdrojové zariadenie StbEmu zostane nezmenené.

Limit JSON je **16 MiB (16 777 216 bajtov)**. Importované súbory sa overujú a zachovávajú svoje pôvodné bajty. Importovaný súbor je označený **Source device unknown**; kontrola integrity neurčuje, kto ho vytvoril. Neúspešný externý export môže zanechať neúplný cieľový súbor, pričom existujúce miestne zálohy zostanú zachované.

:::note
Záložné súbory môžu obsahovať heslá, údaje portálov a identifikátory zariadení. Export a zdieľanie tieto hodnoty zachovávajú; podľa toho vyberte cieľ alebo príjemcu.
:::

## Obnovenie zálohy {/* #restore-a-backup */}

1. Vyberte **Restore backup** pri položke v knižnici alebo na stránke akcií zariadenia.
2. Vyberte **Destination device**, **Backup to restore** a podporovaný **Restore mode**.
3. Vyberte **Review restore**. Skontrolujte pridané, prepísané a odstránené profily; **Changed settings**; mapovania ovládača; vylúčené miestne metadáta a nekompatibilné alebo uzamknuté polia.
4. Označte potvrdzovacie políčko a potom vyberte **Apply restore**.

![Obrazovka obnovenia zobrazujúca správanie Merge](/img/companion/restore.png)

**Merge** prepíše profily so zhodnými UUID, pridá nové profily a ponechá profily, ktoré existujú iba v cieli. **Replace all** navyše odstráni cieľové profily chýbajúce v zálohe. Zhoda sa určuje podľa identifikátorov, nie názvov profilov. Oba režimy obnovujú prenosné nastavenia aplikácie a mapovania ovládača. Metadáta miestne pre cieľ, napríklad miestne identifikátory riadkov, verzia aplikácie a priečinok aktualizácií, sú vylúčené.

:::warning
Pred použitím skontrolujte každé prepísanie a odstránenie. Replace all nahradí celú množinu profilov; neslúži na pridanie iba vybratých profilov. Na výberové kopírovanie použite [prenosy profilov](transferring-profiles.md).
:::

## Výsledky a použitie uložených nastavení {/* #results-and-applying-saved-settings */}

Náhľad s uplynutou platnosťou vyžaduje **Start a new attempt** a novú kontrolu. Pri neistom výsledku pred opakovaním obnovenia skontrolujte [výsledky operácií](profiles.md#operation-results). Obnova stavu operácie môže zisťovať stav cieľa aj vtedy, keď pôvodná záloha už nie je dostupná.

Uložené nastavenia a účinky v spustenej aplikácii sú oddelené. Zmenené nastavenia virtuálneho ovládača sa prejavia pri najbližšom bežnom pozastavení a obnovení StbEmu, veľkosť vyrovnávacej pamäte vyžaduje reštart procesu StbEmu a zmena jazyka môže znova vytvoriť jeho aktivitu. Príznak kompatibility UPnP neprepína aktuálne spustené UPnP ani po reštarte. **Check result** tieto aktualizácie spustenej aplikácie neopakuje.
