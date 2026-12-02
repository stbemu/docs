---
id: faq
title: Ofte stillede spørgsmål
sidebar_label: Ofte stillede spørgsmål
---

import FAQ from '@site/src/components/FAQ';

# Ofte stillede spørgsmål {/* #faq */}

<FAQ id="google-play-pay-again" question="Jeg har betalt for StbEmu Pro på Google Play, men kan ikke hente den. Google Play beder mig betale igen">
    Dette er et kendt problem i Google Play. Vent op til 24 timer, mens Google Play behandler betalingen og opdaterer oplysningerne på dine enheder.
    Du kan også åbne en browser på din computer eller mobilenhed, gå til [Google Play](https://play.google.com/store),
    finde StbEmu Pro ([direkte link](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro))
    og installere den på dine enheder via fjerninstallation.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Appen nulstiller lydstyrken, når jeg skifter kanal">
    Dette er et kendt problem på visse Sony-, Philips- og Xiaomi-enheder. Andre enheder kan også være berørt.

    Løs problemet ved at indstille appen til at bruge systemets fælles lydstyrke:
    gå til [Settings](settings/index.md) > [Common settings](settings/common_settings.md), og aktivér ***Always use system volume level***.
    Genindlæs den aktive portal fra appmenuen for at anvende ændringerne.
</FAQ>

<FAQ id="customize-portal-ui" question="Hvordan tilpasser jeg portalens brugerflade? Jeg kan ikke lide farverne eller ikonerne">
    Portaler ligger på din IPTV-udbyders servere. Du kan kun tilpasse brugerfladen, hvis udbyderen tilbyder denne mulighed.
    De fleste portaler understøtter ikke tilpasning af brugerfladen, så kun IPTV-udbyderen kan ændre deres udseende.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="Kanaler forsvinder fra Favoritter, når jeg genindlæser portalen, eller jeg kan ikke ændre deres rækkefølge">
    Alle kanallister, også favoritter, gemmes på IPTV-udbyderens servere. Hvis appen ikke indlæser dine favoritter
    eller indlæser dem i forkert rækkefølge, er portalen ikke konfigureret korrekt af udbyderen.
    Kun udbyderen kan løse problemet.
</FAQ>

<FAQ id="channels-buffer" question="Kanaler buffer ofte under afspilning">
    Hyppig buffering betyder normalt, at din eller IPTV-udbyderens netværksforbindelse ikke er stabil eller hurtig nok
    til at streame video til enheden. Hvis du er sikker på, at din forbindelse virker korrekt, skal du kontakte IPTV-udbyderen.
</FAQ>

<FAQ id="m3u-support" question="Understøtter appen M3U-afspilningslister?">
    StbEmu understøtter ikke M3U eller andre afspilningslister. Den understøtter kun portaler beregnet til MAG-bokse.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="Jeg kan ikke oprette eller gendanne en sikkerhedskopi i appen">
    Funktionen virker i øjeblikket kun korrekt på Android 10 og ældre. Fra Android 11 kan apps som standard kun læse og skrive filer
    i deres egne mapper. Apps kan bede om adgang til andre mapper, men det virker ikke på visse
    Android TV-enheder og set-top-bokse. De underliggende problemer bliver ikke rettet:
    [1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

    Hvis din enhed er berørt, kan du ikke oprette eller gendanne sikkerhedskopier på den.
</FAQ>
