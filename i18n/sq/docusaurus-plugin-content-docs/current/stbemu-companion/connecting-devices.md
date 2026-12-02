---
title: Lidhja e pajisjeve
sidebar_label: Lidhja e pajisjeve
---

# Lidhja e pajisjeve {/* #connecting-devices */}

## Zbuloni StbEmu {/* #discover-stbemu */}

1. Lidhni telefonin ose tabletin dhe pajisjen StbEmu me të njëjtin rrjet lokal të arritshëm.
2. Në StbEmu, hapni **Settings > Companion** dhe aktivizoni shërbimin. Shihni [cilësimet Companion të StbEmu](../settings/companion.md).
3. Hapni faqen **Devices** në Companion. Pajisjet e verifikuara shfaqen si karta të ruajtura. Hapni kartën e instalimit StbEmu që doni të menaxhoni.

![Faqja e pajisjeve duke kërkuar në rrjetin lokal](/img/companion/devices-empty.png)

Nëse nuk shfaqet asgjë, kontrolloni nëse qasja Companion është aktivizuar në StbEmu dhe nëse Android lejon qasjen në rrjetin lokal. Zgjidhni **Retry**, ose lidhuni manualisht.

### Shtoni një adresë manualisht {/* #add-an-address-manually */}

Zgjidhni **Add by IP address**. Shkruani **IPv4 or IPv6 address** dhe portën e shfaqur në StbEmu, pastaj zgjidhni **Connect**. Kur porta lihet bosh, përdoret **10000**. Shkruani një adresë IP, jo URL faqeje interneti apo emër hosti. Futja manuale nuk anashkalon verifikimin apo çiftimin. Pajisjet me çiftim të vlefshëm të ruajtur mund të rilidhen pa futur kod të ri.

![Pajisje e ruajtur në pritje të çiftimit](/img/companion/devices-saved.png)

## Çiftoni një pajisje {/* #pair-a-device */}

1. Te **Settings > Companion** në StbEmu, nisni çiftimin për të shfaqur një kod.
2. Në faqen e veprimeve të pajisjes në Companion, shkruani kodin te **Eight-digit pairing code**.
3. Zgjidhni **Pair device** dhe prisni për **Connected**.

![Shkrimi i kodit të çiftimit](/img/companion/pairing.png)

Nëse kodi skadon, shfaqni një të ri në StbEmu. Nëse tentativat kufizohen për shkak të shpeshtësisë, prisni para se të provoni përsëri. Çiftimi ruhet për lidhjet e ardhshme për aq kohë sa StbEmu vazhdon ta autorizojë. Heqja e qasjes në StbEmu pengon edhe përdorimin e autorizimit të ruajtur.

## Rilidhni, riemërtoni ose hiqni {/* #reconnect-rename-or-remove */}

**Disconnect** mbyll lidhjen dhe e mban pajisjen të ruajtur. Për t'u rilidhur, hapni kartën e saj dhe zgjidhni **Connect**. Ndryshimi i rrjetit mund t'i ndërpresë lidhjet; rilidhuni pasi të rikthehet lidhja lokale.

Përdorni butonin me laps (**Rename device**) për të caktuar një emër lokal. **Use app name** rikthen emrin e raportuar nga StbEmu. Riemërtimi këtu nuk ndryshon emrin e vetë StbEmu.

Butoni me kosh (**Remove device**) kërkon konfirmim. Ai heq lidhjen dhe çiftimin e ruajtur nga ky telefon, ruan skedarët e kopjeve rezervë dhe nuk ndryshon asgjë në StbEmu. Pajisja e hequr nuk do të rishfaqet automatikisht nga zbulimi. Për ta shtuar përsëri, përdorni **Add by IP address** dhe çiftojeni sërish.
