---
title: Fjernbetjening
sidebar_label: Fjernbetjening
---

# Fjernbetjening {/* #remote-control */}

Åbn en tilsluttet enhed, og vælg **Remote control**. Handlingen vises kun, når enheden understøtter godkendt fjerninput. Knapperne styrer StbEmu og portalen; de er adskilt fra den ældre MAG-fjerntjeneste under [Legacy remote](../settings/common_settings.md#legacy-remote).

![Fjernbetjening med rulning, farvetaster og retningsknapper](/img/companion/remote-control.png)

Tryk på en knap for normal handling. Hold den nede for lang handling eller gentagne tryk, hvor det understøttes. Slip for at afslutte. Knapper og holdeadfærd afhænger af enheden; ikke alle taster kan gentages. Rul for at finde flere knapper, herunder afspilning, lydstyrke, kanal og tal.

Kun én tastebevægelse er aktiv ad gangen. Hvis du forlader fjernbetjeningen eller appen, mister forbindelsen eller godkendelsen, annulleres aktivt input. Input gentages ikke efter genforbindelse: forbind igen, og tryk bevidst på ny.

## Forstå feedbacken {/* #read-the-feedback */}

Lokal tryk-/holdefeedback betyder, at Companion genkendte bevægelsen. **Awaiting device confirmation** betyder, at resultatet afventes. **Device accepted input** bekræfter, at StbEmu accepterede input, men ikke nødvendigvis at kanal- eller portalhandlingen blev fuldført.

Ved **Input target unavailable** kontrolleres forbindelsen. Ved **Authorization expired. Pair again.** skal du vise en ny kode i StbEmu og indtaste den i Companion. Stop med at bruge en handling, der ikke længere understøttes, og kontrollér de tilgængelige knapper. Forbind igen, hvis input fortsat er utilgængeligt.

Ret fjernbetjeningens vibration under **Settings > Interface > Remote control haptic feedback**. Den er uafhængig af **UI haptic feedback**; synlig feedback virker stadig uden vibration.
