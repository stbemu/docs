---
title: Kopjet rezervë dhe rikthimi
sidebar_label: Kopjet rezervë dhe rikthimi
---

# Kopjet rezervë dhe rikthimi {/* #backups-and-restore */}

Biblioteka **Backups** e Companion i ruan privatisht në telefonin ose tabletin tuaj kopjet rezervë JSON të përfunduara të StbEmu. Skedarët e ruajtur mbeten të disponueshëm pa lidhje interneti. Kjo bibliotekë është e veçantë nga [kopja rezervë e sistemit Android](system-backup.md), që mbron gjendjen e vetë Companion.

![Biblioteka e kopjeve rezervë dhe krijimi i kopjes së pajisjes](/img/companion/backup-library.png)

## Ruani dhe menaxhoni skedarët {/* #save-and-manage-files */}

- **Create backup:** hapni veprimin **Create backup** të një pajisjeje të çiftuar e të lidhur, shkruani **Backup name** dhe zgjidhni **Create backup**. Prisni për **Backup saved**.
- **Import backup:** hapni **Backups** nga menyja e aplikacionit, zgjidhni **Import backup** dhe zgjidhni një skedar JSON të StbEmu. Importimi, eksportimi ose ndarja lokale nuk kërkon pajisje StbEmu të lidhur.
- **Export JSON:** zgjidhni këtë veprim në hyrjen e kopjes rezervë në bibliotekë, pastaj zgjidhni një destinacion të jashtëm.
- **Share JSON:** zgjidhni këtë veprim në hyrjen e kopjes rezervë për të hapur panelin e ndarjes së Android. Hapja e tij nuk konfirmon dërgimin në aplikacionin e zgjedhur.
- **Delete local backup:** konfirmoni fshirjen e asaj kopjeje lokale. Pajisja burimore StbEmu mbetet e pandryshuar.

Kufiri i JSON është **16 MiB (16,777,216 bajte)**. Skedarët e importuar kontrollohen për vlefshmëri dhe i ruajnë bajtet origjinale. Një skedar i importuar etiketohet **Source device unknown**; kontrolli i integritetit nuk përcakton kush e krijoi. Një eksport i jashtëm i dështuar mund të lërë skedar të paplotë në destinacion, ndërsa kopjet rezervë lokale ekzistuese ruhen.

:::note
Skedarët e kopjeve rezervë mund të përmbajnë fjalëkalime, të dhëna portali dhe identifikues pajisjesh. Eksportimi dhe ndarja i ruajnë këto vlera; zgjidhni destinacionin ose marrësin duke pasur parasysh këtë.
:::

## Riktheni një kopje rezervë {/* #restore-a-backup */}

1. Zgjidhni **Restore backup** nga një hyrje e bibliotekës ose nga faqja e veprimeve të një pajisjeje.
2. Zgjidhni **Destination device**, **Backup to restore** dhe një **Restore mode** të mbështetur.
3. Zgjidhni **Review restore**. Kontrolloni profilet e shtuara, të mbishkruara dhe të hequra; **Changed settings**; caktimet e telekomandës; metadatat lokale të përjashtuara; dhe fushat e papërputhshme ose të kyçura.
4. Shënoni kutinë e konfirmimit, pastaj zgjidhni **Apply restore**.

![Ekrani i rikthimit që shfaq sjelljen Merge](/img/companion/restore.png)

**Merge** mbishkruan profilet me UUID që përputhen, shton profile të reja dhe mban profilet që gjenden vetëm në destinacion. **Replace all** heq gjithashtu profilet e destinacionit që mungojnë në kopjen rezervë. Përputhja përdor identifikuesit, jo emrat e profileve. Të dyja mënyrat rikthejnë cilësimet e transferueshme të aplikacionit dhe caktimet e telekomandës. Metadatat lokale të destinacionit, si identifikuesit lokalë të rreshtave, versioni i aplikacionit dhe dosja e përditësimeve, përjashtohen.

:::warning
Shqyrtoni çdo mbishkrim dhe heqje para zbatimit. Replace all zëvendëson grupin e profileve; nuk është mënyrë për të shtuar vetëm profile të zgjedhura. Për kopje përzgjedhëse, përdorni [transferimet e profileve](transferring-profiles.md).
:::

## Rezultatet dhe zbatimi i cilësimeve të ruajtura {/* #results-and-applying-saved-settings */}

Një pamje paraprake e skaduar kërkon **Start a new attempt** dhe shqyrtim të ri. Kur rezultati është i paqartë, kontrolloni [rezultatet e veprimeve](profiles.md#operation-results) para se të përsëritni një rikthim. Rikuperimi mund të pyesë destinacionin edhe nëse kopja rezervë fillestare nuk është më e disponueshme.

Cilësimet e ruajtura dhe efektet gjatë ekzekutimit janë të veçanta. Nëse ndryshojnë, cilësimet e telekomandës virtuale hyjnë në fuqi në ndalimin/rifillimin e ardhshëm normal të StbEmu, madhësia e memories së përkohshme kërkon rinisjen e procesit StbEmu dhe gjuha mund të rikrijojë aktivitetin e tij. Parametri i përputhshmërisë UPnP nuk aktivizon ose çaktivizon UPnP gjatë ekzekutimit aktual, edhe pas rinisjes. **Check result** nuk i riprovon këto përditësime gjatë ekzekutimit.
