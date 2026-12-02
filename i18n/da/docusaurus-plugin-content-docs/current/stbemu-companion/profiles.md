---
title: Administration af profiler
sidebar_label: Profiler
---

# Administration af profiler {/* #managing-profiles */}

Åbn en tilsluttet enhed, og vælg **Profiles**. Listen viser profilnavne, identifikatorer (UUID'er) og tilgængelige portaladresser. Vælg en profil for at se indstillingerne. Brug **Load more** til flere sider og **Refresh** til aktuelle data. Handlinger afhænger af enhedens understøttede tilladelser.

## Opret, redigér og slet {/* #create-edit-and-delete */}

- Vælg **Create profile** på listen. De understøttede oprettelsesfelter omfatter **Name** og **Portal URL**. Urørte felter bruger StbEmus standardværdier.
- Åbn en profil, og vælg **Edit profile** for at ændre understøttede redigerbare felter. Kun redigerede felter ændres; øvrige indstillinger på enheden bevares.
- Vælg **Delete profile** for at forberede sletning. Gennemgå eventuelt skift af aktiv profil eller erstatningsprofil før bekræftelse.

Vælg **Review changes**, gennemgå forhåndsvisning og advarsler, og vælg **Confirm changes** eller **Confirm deletion**. Første handling gemmer eller sletter ikke straks profilen. Inkompatible ændringer kan ikke bekræftes. Hvis profilen eller felterne ændres under redigering, skal du opdatere og gennemgå igen.

Se forklaringerne på StbEmus profilfelter under [STB-profiler](../settings/profiles.md).

## Kopiér en profil {/* #copy-a-profile */}

Åbn en profil, og vælg **Copy profile**. Vælg **This device** for en kopi på samme enhed, og gennemgå og bekræft ændringerne. Kopien har en ny identitet; identificér den ikke kun ved navnet. **Edit copied profile** åbner den returnerede kopi, ikke originalen, når handlingen vises efter gennemførelse.

Vælger du en anden egnet parret enhed, åbnes [overførselsforløbet](transferring-profiles.md) med den valgte profil.

## Handlingsresultater {/* #operation-results */}

Hvis forbindelsen fejler, eller resultatet er usikkert, skal du åbne enhedens **Recent operation results** og bruge **Check result**, før du starter en ny ændring. Det kræver en godkendt forbindelse og forespørger den oprindelige handling uden at sende ændringen igen. Det gælder også [overførsler](transferring-profiles.md) og [gendannelser](backups.md).

En udløbet forhåndsvisning kræver ny udtrykkelig gennemgang. Annullering kan falde sammen med lagring; læs derfor slutresultatet i stedet for at antage, at **Cancel operation** fortrød ændringerne. **Changes saved on the device** bekræfter gemte data; opdatering under kørsel kan stadig afventes. Resultatkontrol gentager ikke denne opdatering, og en slettet profilkopi genskabes aldrig ved at kontrollere historikken.
