---
title: Transferimi i profileve dhe cilësimeve
sidebar_label: Transferimet e profileve
---

# Transferimi i profileve dhe cilësimeve {/* #transferring-profiles-and-settings */}

Përdorni transferimin për të kopjuar përmbajtjen e zgjedhur drejtpërdrejt mes dy instalimeve të ndryshme StbEmu të çiftuara. Të dyja duhet të jenë të lidhura dhe të mbështesin veprimet e zgjedhura të burimit dhe destinacionit. Për një kopje në të njëjtin instalim, përdorni [Copy profile > This device](profiles.md#copy-a-profile).

![Ekrani i transferimit në pritje të një destinacioni të përputhshëm](/img/companion/transfer.png)

## Zgjidhni dhe shqyrtoni {/* #select-and-review */}

1. Hapni pajisjen burimore dhe zgjidhni **Transfer to another device**.
2. Zgjidhni **Destination device**. Nëse nuk ka asnjë të disponueshme, kthehuni te **Devices**, lidhni një pajisje tjetër të çiftuar dhe provoni përsëri.
3. Zgjidhni **Application settings and remote mappings**, profilet ose të dyja. Për profilet, zgjidhni **Do not copy profiles**, **All profiles** ose **Choose individual profiles**. Duhet të zgjidhet të paktën një kategori.
4. Zgjidhni **Review transfer**. Kontrolloni profilet e reja, ndryshimet e cilësimeve, efektet e caktimeve të telekomandës, ndryshimet e profilit aktiv, përjashtimet dhe papërputhshmëritë.
5. Zgjidhni **I confirm these changes**, pastaj **Confirm transfer**.

Përzgjedhja individuale kërkon një listë të plotë dhe aktuale të profileve burimore. Nëse një profil i zgjedhur zhduket, përdorni **Refresh** për të kontrolluar listën, pastaj hiqni vetë shenjën nga çdo profil që ende mungon. Rifreskimi nuk heq apo zëvendëson në heshtje profilet e zgjedhura.

## Çfarë ndryshon {/* #what-changes */}

Profilet e transferuara janë kopje të reja me identitete të reja në destinacion. Profilet ekzistuese në destinacion mbahen. Adresat MAC, numrat serialë, identifikuesit e pajisjeve dhe vlerat e tjera të profilit ruhen, ndaj kopjimi nuk krijon abonim të ri apo autorizim nga ofruesi. Ky proces nuk ka zgjedhje **Merge**/**Replace all**; këto mënyra i përkasin [rikthimit të kopjes rezervë](backups.md#restore-a-backup).

Transferimet vetëm me profile mbajnë cilësimet e aplikacionit, caktimet e telekomandës dhe përzgjedhjen aktive të destinacionit. Transferimet vetëm me cilësime mbajnë profilet dhe përzgjedhjen aktive të destinacionit. Kur kopjohen të dyja, profili aktiv i burimit bëhet aktiv përmes kopjes së tij të re vetëm nëse përfshihet ai profil; përndryshe mbahet përzgjedhja aktive e destinacionit.

Cilësimet e aplikacionit përfshijnë preferencat e transferueshme të StbEmu dhe caktimet e tasteve të telekomandës, por jo gjuhën/temën e Companion, autorizimet e çiftimit, identitetin e shërbimit apo historikun e veprimeve. Vlerat e pambështetura raportohen në vend që të hidhen poshtë në heshtje. Shqyrtoni cilësimet e lidhura me fjalëkalimet dhe të tjerat që mbishkruhen para se të konfirmoni. Disa cilësime të ruajtura kërkojnë ndryshim të ciklit të punës ose rinisje të StbEmu; shihni [zbatimin e cilësimeve të ruajtura](backups.md#results-and-applying-saved-settings).

Pasi Companion të raportojë se gjendja e kapur e burimit është verifikuar, pikërisht ajo tentativë mund të vazhdojë nëse burimi shkëputet. Transferimi nuk krijon hyrje të përhershme në bibliotekën e kopjeve rezervë. Për rezultate të paqarta ose anulim, përdorni [rezultatet e veprimeve](profiles.md#operation-results).
