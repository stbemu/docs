---
title: Android-systembackup
sidebar_label: Android-systembackup
---

# Android-systembackup {/* #android-system-backup */}

Åbn **Settings > Backups > System backup**. Android-systembackup kan efter en vellykket Android-gendannelse gendanne Companion-præferencer, gemte enheder og navne, bekræftet tillid og stadig gyldige parringsoplysninger. Det er adskilt fra gendannelse af en [StbEmu JSON-kopi](backups.md) på en parret enhed.

## Include local archives {/* #include-local-archives */}

**Include local archives** er aktiveret som standard. Den medtager egnede færdige StbEmu-kopier fra biblioteket i fremtidige systemkopier. Deaktivering bevarer lokale filer og Companion-indstillinger/enheder, men udelader arkiver fra fremtidige kopier. Den sletter ikke ældre indhold i skyen.

Siden viser et estimat af den valgte størrelse. Brug **Refresh estimate** til ny måling, **Open Android settings** til at kontrollere Androids backupkonfiguration eller **Open archive library / manual export** til selv at eksportere filer.

## Tilgængelighed og grænser {/* #availability-and-limits */}

Systembackup kræver **Android 9 eller nyere**, selvom Companion selv understøtter Android 8. Krypteret skybackup kræver også en understøttet konto, sikker skærmlås og Androids klientkryptering. Android styrer tidsplan, transportberettigelse og tilgængelig gendannelse.

Den nominelle skykvote er **25 MiB**; den faktisk tilgængelige kvote kan være lavere. Grænsen på **256 MiB** mellem enheder er en appgrænse, ikke et løfte om transportkapacitet. Hvis hele udvalget er for stort, udelades lokale arkiver eller eksporteres manuelt. Companion sikkerhedskopierer ikke ubemærket kun en del af udvalget.

Et estimat eller en lokal klargøringsmeddelelse bekræfter ikke, at Android har gemt en skykopi. Et utilgængeligt estimat betyder ikke en kopi på nul bytes. Hvis siden melder, at backup er deaktiveret eller ikke understøttet, skal du eksportere arkiver manuelt i stedet for at antage, at data er beskyttet.

## Efter Android gendanner Companion {/* #after-android-restores-companion */}

Gendannede enheder skal bekræftes, før de vises som tilsluttede. Stadig godkendte parringsoplysninger kan forbinde uden ny parring, men gendannelse kan ikke fortryde tilbagekaldelse i StbEmu. Gendannede kopier deler samme tilladelser; tilbagekaldelse rammer også disse kopier.

Biblioteket viser færdige arkivfiler, som faktisk blev gendannet. Metadata alene genskaber ikke manglende filer. En uafsluttet handling sendes ikke automatisk igen; forbind igen, og kontrollér [handlingsresultater](profiles.md#operation-results), når de er tilgængelige.
