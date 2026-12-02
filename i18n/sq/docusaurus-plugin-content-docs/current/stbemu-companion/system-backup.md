---
title: Kopja rezervë e sistemit Android
sidebar_label: Kopja rezervë e sistemit Android
---

# Kopja rezervë e sistemit Android {/* #android-system-backup */}

Hapni **Settings > Backups > System backup**. Pas një rikthimi të suksesshëm nga Android, kopja rezervë e sistemit Android mund të rikthejë preferencat e Companion, pajisjet dhe emrat e ruajtur, besimin e verifikuar dhe kredencialet ende të vlefshme të çiftimit. Kjo është e veçantë nga rikthimi i një [kopjeje rezervë JSON të StbEmu](backups.md) në një pajisje të çiftuar.

## Përfshini arkivat lokale {/* #include-local-archives */}

**Include local archives** aktivizohet si parazgjedhje. Ai përfshin kopjet rezervë të përfunduara dhe të përshtatshme të StbEmu nga biblioteka lokale në kopjet e ardhshme të sistemit. Çaktivizimi i tij i mban skedarët lokalë dhe cilësimet/pajisjet e Companion, por përjashton arkivat nga kopjet e ardhshme. Nuk fshin përmbajtjen e vjetër në renë kompjuterike.

Faqja shfaq një vlerësim të madhësisë së zgjedhur. Përdorni **Refresh estimate** për të matur përsëri, **Open Android settings** për të kontrolluar konfigurimin e kopjes rezervë Android, ose **Open archive library / manual export** për t'i eksportuar vetë skedarët.

## Disponueshmëria dhe kufijtë {/* #availability-and-limits */}

Kopja rezervë e sistemit kërkon **Android 9 e më të ri**, megjithëse vetë Companion mbështet Android 8. Kopja e enkriptuar në renë kompjuterike kërkon edhe një llogari të mbështetur, kyçje të sigurt ekrani dhe enkriptim në anën e klientit të Android. Android kontrollon planifikimin, përshtatshmërinë e mënyrës së transportit dhe disponueshmërinë e rikthimit.

Kuota nominale në renë kompjuterike është **25 MiB**; kuota reale e disponueshme mund të jetë më e ulët. Kufiri **256 MiB** për transferimin mes pajisjeve është kufi i aplikacionit, jo premtim për kapacitetin e transportit. Nëse e gjithë përzgjedhja është tepër e madhe, përjashtoni arkivat lokale ose eksportojini manualisht. Companion nuk ruan në heshtje vetëm një pjesë të përzgjedhjes.

Një vlerësim ose mesazh i përgatitjes lokale nuk konfirmon se Android ka ruajtur një kopje në renë kompjuterike. Një vlerësim i padisponueshëm nuk nënkupton kopje me madhësi zero. Nëse faqja raporton se kopja rezervë është e çaktivizuar ose e pambështetur, përdorni eksportimin manual të arkivave pa supozuar se të dhënat janë të mbrojtura.

## Pasi Android të rikthejë Companion {/* #after-android-restores-companion */}

Pajisjet e rikthyera duhet të verifikohen para se të shfaqen si të lidhura. Kredencialet e çiftimit ende të autorizuara mund të rilidhen pa çiftim të ri, por rikthimi nuk mund të zhbëjë heqjen e qasjes në StbEmu. Kopjet e rikthyera ndajnë të njëjtat autorizime; heqja e një autorizimi prek edhe ato kopje.

Biblioteka rendit skedarët e përfunduar të arkivave që u rikthyen realisht. Vetëm metadatat nuk rikrijojnë skedarët që mungojnë. Një veprim i papërfunduar nuk dërgohet përsëri automatikisht; rilidhuni dhe kontrolloni [rezultatet e veprimeve](profiles.md#operation-results) kur janë të disponueshme.
