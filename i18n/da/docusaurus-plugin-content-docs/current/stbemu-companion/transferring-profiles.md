---
title: Overførsel af profiler og indstillinger
sidebar_label: Profiloverførsel
---

# Overførsel af profiler og indstillinger {/* #transferring-profiles-and-settings */}

Brug overførsel til at kopiere udvalgt indhold direkte mellem to forskellige parrede StbEmu-installationer. Begge skal være tilsluttet og understøtte de valgte kilde- og destinationshandlinger. Brug [Copy profile > This device](profiles.md#copy-a-profile) til en kopi på samme installation.

![Overførsel afventer en kompatibel destination](/img/companion/transfer.png)

## Vælg og gennemgå {/* #select-and-review */}

1. Åbn kildeenheden, og vælg **Transfer to another device**.
2. Vælg **Destination device**. Hvis ingen findes, skal du gå tilbage til **Devices**, forbinde en anden parret enhed og prøve igen.
3. Vælg **Application settings and remote mappings**, profiler eller begge dele. Vælg **Do not copy profiles**, **All profiles** eller **Choose individual profiles** for profiler. Mindst én kategori skal vælges.
4. Vælg **Review transfer**. Gennemgå nye profiler, indstillingsændringer, tastetilknytninger, skift af aktiv profil, udeladelser og inkompatibilitet.
5. Vælg **I confirm these changes**, og derefter **Confirm transfer**.

Individuelt valg kræver en fuldstændig, aktuel profilliste fra kilden. Hvis en valgt profil forsvinder, skal du kontrollere listen med **Refresh** og udtrykkeligt fravælge profiler, der stadig mangler. Opdatering fjerner eller erstatter ikke valgte profiler ubemærket.

## Hvad ændres {/* #what-changes */}

Overførte profiler er nye kopier med nye identiteter på destinationen. Eksisterende profiler bevares. MAC-adresser, serienumre, enheds-id'er og andre profilværdier bevares, så kopiering skaber ikke et nyt abonnement eller en udbydergodkendelse. Forløbet har intet **Merge**/**Replace all**-valg; de tilstande hører til [gendannelse af sikkerhedskopier](backups.md#restore-a-backup).

Overførsel kun af profiler bevarer destinationens appindstillinger, tastetilknytninger og aktive valg. Overførsel kun af indstillinger bevarer profiler og aktivt valg. Ved kopiering af begge bliver kildeprofilens nye kopi kun aktiv, hvis den aktive kildeprofil er med; ellers bevares destinationens aktive valg.

Appindstillinger omfatter flytbare StbEmu-præferencer og tastetilknytninger, men ikke Companions sprog/tema, parringstilladelser, tjenesteidentitet eller historik. Ikke-understøttede værdier rapporteres i stedet for at blive kasseret ubemærket. Gennemgå adgangskoder og andre overskrevne indstillinger før bekræftelse. Nogle gemte indstillinger kræver en livscyklusændring eller genstart af StbEmu; se [anvendelse af gemte indstillinger](backups.md#results-and-applying-saved-settings).

Når Companion melder, at kildens øjebliksbillede er bekræftet, kan præcis det forsøg fortsætte, selvom kilden afbrydes. Overførslen opretter ikke en permanent post i sikkerhedskopibiblioteket. Ved usikkert resultat eller annullering bruges [handlingsresultater](profiles.md#operation-results).
