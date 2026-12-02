---
id: common-settings
title: Obecná nastavení
sidebar_label: Obecná nastavení
---

# Obecná nastavení {/* #common-settings */}

Tato nastavení platí pro aplikaci verze 0.8 a novější.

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

### Nastavení {/* #settings */}
#### App Language {/* #app-language */}
Změna jazyka aplikace. Ve výchozím stavu aplikace používá jazyk systému Android, pokud je podporován.

#### Hide navigation bar {/* #hide-navigation-bar */}
Skrýt navigační lištu a její tlačítka (na některých zařízeních nemusí fungovat). Pokud je tato možnost zapnutá a používáte
dotykovou obrazovku, může být nutné klepnout dvakrát, aby se skrytá tlačítka na obrazovce zobrazila.
První klepnutí zobrazí navigační lištu; jde o omezení Androidu.

#### Always show overlay buttons {/* #always-show-overlay-buttons */}
Zobrazovat tlačítka na obrazovce. Tuto možnost byste obvykle měli ponechat zapnutou. Na STB ji můžete vypnout, pokud se tlačítka
zobrazují při stisku tlačítka dálkového ovladače.

#### Screen configuration {/* #screen-configuration */}
Zapnout nebo vypnout otáčení obrazovky při změně orientace zařízení.

#### Keyboard configuration {/* #keyboard-configuration */}
Nastavení dálkového ovládání (není dostupné v bezplatné verzi).

Nastavte server dálkového ovládání pro ovládání portálu softwarovým ovladačem pro MAG 250, AuraHD nebo podobná zařízení.

#### Boot options {/* #boot-options */}
##### Auto start on device boot {/* #auto-start-on-device-boot */}

Spustit aplikaci při zapnutí zařízení. Funguje pouze při instalaci do interního úložiště.
Pokud má zařízení zapnutou zamykací obrazovku (například telefon nebo tablet), aplikace se spustí po odemčení.

#### Stop in the background {/* #stop-in-the-background */}
Pozastavit aplikaci při přepnutí do jiné aplikace.

#### Android TV {/* #android-tv */}
Možnosti specifické pro Android TV.

##### Enable recommendations {/* #enable-recommendations */}

Zapnout karty doporučení na domovské obrazovce Androidu. Aplikace zobrazuje kartu pro každý nastavený profil,
abyste k němu mohli rychle přistupovat.

#### Browser settings {/* #browser-settings */}
Nastavení prohlížeče.

##### Scaling method {/* #scaling-method */}
Pokud je portál příliš velký nebo malý, vyberte jinou metodu změny měřítka prohlížeče.
Na většině zařízení není nutné toto nastavení měnit. Výjimkou je zařízení s rozlišením displeje nižším,
než je rozlišení portálu, obvykle 1280x720.

#### Network settings {/* #network-settings */}
Nastavení sítě.

##### Enable network cache {/* #enable-network-cache */}
Ukládat síťové požadavky do mezipaměti, což obvykle urychluje načítání portálu. Pokud často
zaznamenáváte chyby ověřování nebo jiné síťové problémy, tuto možnost vypněte.

##### Cache size {/* #cache-size */}
Velikost síťové mezipaměti. Výchozí hodnota: 20 MB.
