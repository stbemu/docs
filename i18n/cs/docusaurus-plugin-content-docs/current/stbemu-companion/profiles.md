---
title: Správa profilů
sidebar_label: Profily
---

# Správa profilů {/* #managing-profiles */}

Otevřete připojené zařízení a vyberte **Profiles**. Seznam ukazuje názvy profilů, identifikátory (UUID) a dostupné adresy portálů. Výběrem profilu zobrazíte jeho nastavení. Další stránky načtete pomocí **Load more**, aktuální údaje pomocí **Refresh**. Akce závisejí na oprávněních podporovaných zařízením.

## Vytváření, úpravy a mazání {/* #create-edit-and-delete */}

- V seznamu vyberte **Create profile**. Podporovaná pole pro vytvoření zahrnují **Name** a **Portal URL**. Nedotčená pole použijí výchozí hodnoty StbEmu.
- Otevřete profil a vyberte **Edit profile**, chcete-li změnit podporovaná upravitelná pole. Změní se pouze upravená pole; další nastavení uchovávaná zařízením se zachovají.
- Výběrem **Delete profile** připravíte smazání. Před potvrzením zkontrolujte případnou změnu aktivního profilu nebo náhradní profil.

Vyberte **Review changes**, zkontrolujte náhled a varování a poté vyberte **Confirm changes** nebo **Confirm deletion**. První akce profil ihned neuloží ani nesmaže. Nekompatibilní změny nelze potvrdit. Pokud se profil nebo dostupná pole během úprav změní, obnovte údaje a znovu je zkontrolujte.

Význam polí profilů StbEmu vysvětluje stránka [Profily STB](../settings/profiles.md).

## Kopírování profilu {/* #copy-a-profile */}

Otevřete profil a vyberte **Copy profile**. Pro kopii na stejném zařízení zvolte **This device**, potom zkontrolujte a potvrďte změny. Kopie má novou identitu; neurčujte ji pouze podle názvu. **Edit copied profile**, pokud je po úspěchu dostupné, otevře vrácenou kopii místo původního profilu.

Výběr jiného způsobilého spárovaného zařízení otevře [postup přenosu](transferring-profiles.md) s již vybraným profilem.

## Výsledky operací {/* #operation-results */}

Pokud připojení selže nebo je výsledek nejistý, otevřete **Recent operation results** zařízení a před další změnou použijte **Check result**. Kontrola výsledku vyžaduje oprávněné připojení a dotazuje se na původní operaci; změnu znovu neposílá. Platí to i pro [přenosy](transferring-profiles.md) a [obnovení záloh](backups.md).

Vypršelý náhled vyžaduje novou výslovnou kontrolu. Zrušení může proběhnout současně s ukládáním, proto si přečtěte konečný výsledek a nepředpokládejte, že **Cancel operation** změny vrátilo. **Changes saved on the device** potvrzuje uložení dat; aktualizace za běhu ještě může čekat. Kontrola výsledku znovu neprovádí aktualizaci za běhu a kontrola historie nikdy znovu nevytvoří smazanou kopii profilu.
