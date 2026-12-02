---
title: Sikkerhedskopiering og gendannelse
sidebar_label: Sikkerhedskopiering og gendannelse
---

# Sikkerhedskopiering og gendannelse {/* #backups-and-restore */}

Companions **Backups**-bibliotek gemmer færdige StbEmu JSON-kopier privat på telefonen eller tabletten. Gemte filer er tilgængelige offline. Biblioteket er adskilt fra [Android-systembackup](system-backup.md), som beskytter Companions egen tilstand.

![Sikkerhedskopibibliotek og oprettelse fra en enhed](/img/companion/backup-library.png)

## Gem og administrér filer {/* #save-and-manage-files */}

- **Create backup:** åbn handlingen **Create backup** på en tilsluttet parret enhed, indtast **Backup name**, og vælg **Create backup**. Vent på **Backup saved**.
- **Import backup:** åbn **Backups** fra appmenuen, vælg **Import backup**, og vælg en StbEmu JSON-fil. Lokal import, eksport og deling kræver ingen tilsluttet StbEmu-enhed.
- **Export JSON:** vælg handlingen på kopiens bibliotekspost, og vælg derefter en ekstern placering.
- **Share JSON:** vælg handlingen på kopiens bibliotekspost for at åbne Androids delingsmenu. Åbning bekræfter ikke levering til den valgte app.
- **Delete local backup:** bekræft sletningen af den lokale kopi. Kildeenheden med StbEmu ændres ikke.

JSON-grænsen er **16 MiB (16,777,216 bytes)**. Importerede filer valideres og bevarer deres oprindelige bytes. En importeret fil mærkes **Source device unknown**; integritetskontrol fastslår ikke ophavsmanden. Mislykket ekstern eksport kan efterlade en ufuldstændig destinationsfil, mens eksisterende lokale kopier bevares.

:::note
Sikkerhedskopier kan indeholde adgangskoder, portaldata og enhedsidentifikatorer. Eksport og deling bevarer værdierne; vælg destination og modtager derefter.
:::

## Gendan en sikkerhedskopi {/* #restore-a-backup */}

1. Vælg **Restore backup** fra en bibliotekspost eller enhedens handlingsside.
2. Vælg **Destination device**, **Backup to restore** og en understøttet **Restore mode**.
3. Vælg **Review restore**. Kontrollér tilføjede, overskrevne og fjernede profiler, **Changed settings**, tastetilknytninger, udeladte lokale metadata og inkompatible eller låste felter.
4. Markér bekræftelsesfeltet, og vælg **Apply restore**.

![Gendannelsesskærm med Merge-adfærd](/img/companion/restore.png)

**Merge** overskriver profiler med samme UUID, tilføjer nye og bevarer profiler, der kun findes på destinationen. **Replace all** fjerner også destinationsprofiler, der mangler i kopien. Matchning sker efter identifikatorer, ikke profilnavne. Begge tilstande gendanner flytbare appindstillinger og tastetilknytninger. Destinationslokale metadata såsom række-id'er, appversion og opdateringsmappe udelades.

:::warning
Gennemgå alle overskrivninger og sletninger før anvendelse. Replace all erstatter profilsættet; det tilføjer ikke blot udvalgte profiler. Brug [profiloverførsel](transferring-profiles.md) til udvalgte kopier.
:::

## Resultater og anvendelse af gemte indstillinger {/* #results-and-applying-saved-settings */}

En udløbet forhåndsvisning kræver **Start a new attempt** og ny gennemgang. Ved usikkert udfald skal du kontrollere [handlingsresultater](profiles.md#operation-results), før gendannelsen gentages. Genopretning kan forespørge destinationen, selvom den oprindelige kopi ikke længere findes.

Gemte indstillinger og virkninger under kørsel er adskilte. Ændrede virtuelle fjernindstillinger træder i kraft ved StbEmus næste normale pause/genoptagelse, cachestørrelse kræver procesgenstart, og sprog kan genskabe aktiviteten. UPnP-kompatibilitetsflaget skifter ikke den aktuelle UPnP-funktion, heller ikke efter genstart. **Check result** gentager ikke disse opdateringer.
