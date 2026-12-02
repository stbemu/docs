---
id: common-settings
title: Општа подешавања
sidebar_label: Општа подешавања
---

# Common settings {/* #common-settings */}

Ова подешавања важе за верзију апликације 0.8 и новију.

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
Промените језик апликације. Апликација подразумевано користи језик Android система ако је подржан.

#### Hide navigation bar {/* #hide-navigation-bar */}
Сакријте траку за навигацију и њену дугмад (можда неће радити на неким уређајима). Ако је ова опција укључена и користите
екран осетљив на додир, можда ћете морати да додирнете екран двапут да прикажете скривену дугмад.
Први додир приказује траку за навигацију; ово је ограничење Android-а.

#### Always show overlay buttons {/* #always-show-overlay-buttons */}
Прикажите дугмад на екрану. Ова опција обично треба да остане укључена. На STB уређајима можете је искључити ако се дугмад
појављују када притиснете тастер даљинског управљача.

#### Screen configuration {/* #screen-configuration */}
Укључите или искључите ротацију екрана при промени оријентације уређаја.

#### Keyboard configuration {/* #keyboard-configuration */}
Подешавања даљинског управљача (нису доступна у бесплатној верзији).

Подесите сервер даљинског управљача за управљање порталом помоћу софтверског даљинског управљача за MAG 250, AuraHD или сличне уређаје.

#### Boot options {/* #boot-options */}
##### Auto start on device boot {/* #auto-start-on-device-boot */}

Покрените апликацију при покретању уређаја. Ово ради само ако је апликација инсталирана у интерној меморији.
Ако је на уређају укључен закључан екран (на пример, на телефону или таблету), апликација се покреће после откључавања.

#### Stop in the background {/* #stop-in-the-background */}
Паузирајте апликацију када пређете у другу апликацију.

#### Android TV {/* #android-tv */}
Опције специфичне за Android TV.

##### Enable recommendations {/* #enable-recommendations */}

Укључите картице препорука на почетном екрану Android-а. Апликација приказује картицу за сваки подешени профил
да бисте му брзо приступили.

#### Browser settings {/* #browser-settings */}
Подешавања прегледача.

##### Scaling method {/* #scaling-method */}
Изаберите други метод скалирања прегледача ако портал изгледа превелико или премало.
На већини уређаја не треба мењати ово подешавање. Изузетак је уређај чија је резолуција екрана нижа
од резолуције портала, која је обично 1280x720.

#### Network settings {/* #network-settings */}
Мрежна подешавања.

##### Enable network cache {/* #enable-network-cache */}
Кеширајте мрежне захтеве да бисте у већини случајева убрзали учитавање портала. Искључите ову опцију ако се често
јављају грешке при аутентификацији или други мрежни проблеми.

##### Cache size {/* #cache-size */}
Величина мрежног кеша. Подразумевано: 20 MB.
