---
title: Správa profilov
sidebar_label: Profily
---

# Správa profilov {/* #managing-profiles */}

Otvorte pripojené zariadenie a vyberte **Profiles**. Zoznam zobrazuje názvy profilov, identifikátory (UUID) a dostupné adresy portálov. Vyberte profil na zobrazenie jeho nastavení. Na ďalšie stránky použite **Load more** a na aktuálne údaje **Refresh**. Akcie závisia od oprávnení podporovaných zariadením.

## Vytváranie, úprava a odstraňovanie {/* #create-edit-and-delete */}

- V zozname vyberte **Create profile**. Podporované polia pri vytváraní zahŕňajú **Name** a **Portal URL**. Nezmenené polia používajú predvolené hodnoty StbEmu.
- Otvorte profil a vyberte **Edit profile** na zmenu podporovaných upraviteľných polí. Zmenia sa iba upravené polia; ďalšie nastavenia uchovávané zariadením zostanú zachované.
- Vyberte **Delete profile** na prípravu odstránenia. Pred potvrdením skontrolujte prípadnú zmenu aktívneho profilu alebo náhradný profil.

Vyberte **Review changes**, skontrolujte náhľad a upozornenia a potom vyberte **Confirm changes** alebo **Confirm deletion**. Prvá akcia profil okamžite neuloží ani neodstráni. Nekompatibilné zmeny nemožno potvrdiť. Ak sa počas úprav zmení profil alebo dostupné polia, obnovte údaje a znova ich skontrolujte.

Význam polí profilu StbEmu nájdete v časti [Profily STB](../settings/profiles.md).

## Kopírovanie profilu {/* #copy-a-profile */}

Otvorte profil a vyberte **Copy profile**. Pre kópiu na rovnakom zariadení vyberte **This device**, potom zmeny skontrolujte a potvrďte. Kópia má novú identitu; neurčujte ju iba podľa názvu. Ak je po úspešnom dokončení dostupné **Edit copied profile**, otvorí vrátenú kópiu, nie originál.

Výberom iného oprávneného spárovaného zariadenia otvoríte [postup z príručky prenosu](transferring-profiles.md) s vybratým profilom.

## Výsledky operácií {/* #operation-results */}

Ak pripojenie zlyhá alebo je výsledok neistý, otvorte **Recent operation results** zariadenia a pred ďalšou zmenou použite **Check result**. Kontrola výsledku vyžaduje autorizované pripojenie a zisťuje stav pôvodnej operácie; neodosiela zmenu znova. Platí to aj pre [prenosy](transferring-profiles.md) a [obnovenia záloh](backups.md).

Náhľad s uplynutou platnosťou vyžaduje novú výslovnú kontrolu. Zrušenie môže prebehnúť súčasne s ukladaním, preto si prečítajte konečný výsledok a nepredpokladajte, že **Cancel operation** vrátilo zmeny späť. **Changes saved on the device** potvrdzuje uložené údaje; obnovenie spustenej aplikácie môže ešte prebiehať. Kontrola výsledku neopakuje obnovenie spustenej aplikácie a kontrolou histórie sa odstránená kópia profilu nikdy nevytvorí znova.
