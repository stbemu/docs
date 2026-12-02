---
id: common-settings
title: Všeobecné nastavenia
sidebar_label: Všeobecné nastavenia
---

# Všeobecné nastavenia {/* #common-settings */}

Tieto nastavenia sa vzťahujú na verziu aplikácie 0.8 a novšiu.

- [Settings](#settings)
    - [App Language](#app-language)
    - [Hide navigation bar](#hide-navigation-bar)
    - [Always show overlay buttons](#always-show-overlay-buttons)
    - [Screen configuration](#screen-configuration)
    - [Keyboard configuration](#keyboard-configuration)
- [Boot options](#boot-options)
    - [Auto start on device boot](#auto-start-on-device-boot)
- [Android TV](#android-tv)
    - [Enable recommendations](#enable-recommendations)
- [Browser settings](#browser-settings)
    - [Scaling method](#scaling-method)
- [Network settings](#network-settings)
    - [Enable network cache](#enable-network-cache)
    - [Cache size](#cache-size)

### Settings {/* #settings */}
#### App Language {/* #app-language */}
Zmena jazyka aplikácie. Aplikácia predvolene používa jazyk systému Android, ak ho podporuje.

#### Hide navigation bar {/* #hide-navigation-bar */}
Skrytie navigačného panela a jeho tlačidiel (na niektorých zariadeniach nemusí fungovať). Ak je táto možnosť zapnutá a používate
dotykovú obrazovku, na zobrazenie skrytých tlačidiel na obrazovke môže byť potrebné klepnúť dvakrát.
Prvé klepnutie zobrazí navigačný panel; ide o obmedzenie Androidu.

#### Always show overlay buttons {/* #always-show-overlay-buttons */}
Zobrazenie tlačidiel na obrazovke. Táto možnosť by zvyčajne mala zostať zapnutá. Na STB ju môžete vypnúť, ak sa tlačidlá
zobrazujú pri stlačení tlačidla na diaľkovom ovládači.

#### Screen configuration {/* #screen-configuration */}
Zapnutie alebo vypnutie otáčania obrazovky pri zmene orientácie zariadenia.

#### Keyboard configuration {/* #keyboard-configuration */}
Nastavenia diaľkového ovládača (nedostupné v bezplatnej verzii).

Nakonfigurujte server diaľkového ovládania na ovládanie portálu softvérovým ovládačom pre MAG 250, AuraHD alebo podobné zariadenia.

#### Boot options {/* #boot-options */}
##### Auto start on device boot {/* #auto-start-on-device-boot */}

Spustenie aplikácie pri zapnutí zariadenia. Funguje iba vtedy, ak je aplikácia nainštalovaná vo vnútornom úložisku.
Ak má zariadenie zapnutú uzamknutú obrazovku (napríklad telefón alebo tablet), aplikácia sa spustí po odomknutí.

#### Stop in the background {/* #stop-in-the-background */}
Pozastavenie aplikácie pri prepnutí do inej aplikácie.

#### Android TV {/* #android-tv */}
Možnosti špecifické pre Android TV.

##### Enable recommendations {/* #enable-recommendations */}

Zapnutie kariet s odporúčaniami na domovskej obrazovke Androidu. Aplikácia zobrazí kartu pre každý nakonfigurovaný profil,
aby ste k nemu mali rýchly prístup.

#### Browser settings {/* #browser-settings */}
Nastavenia prehliadača.

##### Scaling method {/* #scaling-method */}
Ak je portál príliš veľký alebo malý, vyberte inú metódu nastavenia mierky prehliadača.
Na väčšine zariadení túto možnosť netreba meniť. Výnimkou je zariadenie s rozlíšením displeja nižším
ako rozlíšenie portálu, ktoré je zvyčajne 1280x720.

#### Network settings {/* #network-settings */}
Nastavenia siete.

##### Enable network cache {/* #enable-network-cache */}
Ukladanie sieťových požiadaviek do vyrovnávacej pamäte vo väčšine prípadov zrýchľuje načítavanie portálu. Vypnite túto možnosť, ak často
narážate na chyby overenia totožnosti alebo iné sieťové problémy.

##### Cache size {/* #cache-size */}
Veľkosť sieťovej vyrovnávacej pamäte. Predvolené: 20 MB.
