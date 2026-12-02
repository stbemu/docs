---
title: Přenos profilů a nastavení
sidebar_label: Přenos profilů
---

# Přenos profilů a nastavení {/* #transferring-profiles-and-settings */}

Přenosem zkopírujete vybraný obsah přímo mezi dvěma různými spárovanými instalacemi StbEmu. Obě musejí být připojené a podporovat zvolené zdrojové a cílové akce. Pro kopii v rámci jedné instalace použijte [Copy profile > This device](profiles.md#copy-a-profile).

![Obrazovka přenosu čekající na kompatibilní cíl](/img/companion/transfer.png)

## Výběr a kontrola {/* #select-and-review */}

1. Otevřete zdrojové zařízení a vyberte **Transfer to another device**.
2. Vyberte **Destination device**. Pokud žádné není dostupné, vraťte se do **Devices**, připojte jiné spárované zařízení a zkuste to znovu.
3. Vyberte **Application settings and remote mappings**, profily nebo obojí. Pro profily zvolte **Do not copy profiles**, **All profiles** nebo **Choose individual profiles**. Musíte vybrat alespoň jednu kategorii.
4. Vyberte **Review transfer**. Zkontrolujte nové profily, změny nastavení, vliv na přiřazení ovladače, změny aktivního profilu, vyloučené položky a nekompatibility.
5. Vyberte **I confirm these changes** a poté **Confirm transfer**.

Jednotlivý výběr vyžaduje úplný aktuální seznam zdrojových profilů. Pokud vybraný profil zmizí, pomocí **Refresh** ověřte seznam a potom výslovně zrušte zaškrtnutí profilů, které stále chybějí. Obnovení seznamu vybrané profily bez upozornění neodstraní ani nenahradí.

## Co se změní {/* #what-changes */}

Přenesené profily jsou nové kopie s novými cílovými identitami. Existující cílové profily se zachovají. MAC adresy, sériová čísla, identifikátory zařízení a další hodnoty profilů se zachovávají, takže kopírování nevytváří nové předplatné ani oprávnění poskytovatele. Tento postup nenabízí **Merge**/**Replace all**; tyto režimy patří k [obnovení zálohy](backups.md#restore-a-backup).

Přenos pouze profilů zachová cílová nastavení aplikace, přiřazení ovladače a aktivní výběr. Přenos pouze nastavení zachová cílové profily a aktivní výběr. Při kopírování obojího se zdrojový aktivní profil aktivuje prostřednictvím nové kopie jen tehdy, je-li součástí výběru; jinak se zachová aktivní výběr cíle.

Nastavení aplikace zahrnují přenosné předvolby StbEmu a přiřazení tlačítek ovladače, nikoli jazyk či motiv Companion, párovací oprávnění, identitu služby nebo historii operací. Nepodporované hodnoty se hlásí, nezahazují se bez upozornění. Před potvrzením zkontrolujte přepisovaná nastavení včetně hesel. Některá uložená nastavení vyžadují změnu životního cyklu StbEmu nebo restart; viz [použití uložených nastavení](backups.md#results-and-applying-saved-settings).

Jakmile Companion oznámí ověření zdrojového snímku, může tento konkrétní pokus pokračovat i po odpojení zdroje. Přenos nevytváří trvalou položku v knihovně záloh. Při nejistém výsledku nebo zrušení použijte [výsledky operací](profiles.md#operation-results).
