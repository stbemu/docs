---
title: Copierea de siguranță Android
sidebar_label: Copierea de siguranță Android
---

# Copierea de siguranță Android {/* #android-system-backup */}

Deschideți **Settings > Backups > System backup**. După o restaurare Android reușită, copierea de siguranță Android poate restaura preferințele Companion, dispozitivele și numele salvate, încrederea verificată și acreditările de asociere încă valabile. Este separată de restaurarea unei [copii de siguranță JSON StbEmu](backups.md) pe un dispozitiv asociat.

## Includerea arhivelor locale {/* #include-local-archives */}

**Include local archives** este activat implicit. Include copiile StbEmu finalizate eligibile din biblioteca locală în viitoarele copii de siguranță ale sistemului. Dezactivarea păstrează fișierele locale și setările/dispozitivele Companion, dar exclude arhivele din copiile viitoare. Nu șterge conținutul mai vechi din cloud.

Pagina afișează dimensiunea estimată a selecției. Utilizați **Refresh estimate** pentru o nouă măsurare, **Open Android settings** pentru a verifica configurația copierii de siguranță Android sau **Open archive library / manual export** pentru a exporta singur fișierele.

## Disponibilitate și limite {/* #availability-and-limits */}

Copierea de siguranță a sistemului necesită **Android 9 sau ulterior**, deși aplicația Companion acceptă Android 8. Copierea criptată în cloud necesită și un cont compatibil, blocarea securizată a ecranului și criptarea Android pe dispozitiv. Android controlează programarea, eligibilitatea mecanismelor de transfer și disponibilitatea restaurării.

Spațiul nominal din cloud este de **25 MiB**; cota efectiv disponibilă poate fi mai mică. Limita de **256 MiB** pentru transferul între dispozitive este o limită a aplicației, nu o garanție a capacității mecanismului de transfer. Dacă selecția completă este prea mare, excludeți arhivele locale sau exportați-le manual. Companion nu creează automat o copie de siguranță parțială a selecției.

O estimare sau un mesaj de pregătire locală nu confirmă că Android a stocat o copie în cloud. O estimare indisponibilă nu înseamnă o copie de dimensiune zero. Dacă pagina raportează că funcția este dezactivată sau neacceptată, exportați manual arhivele, fără a presupune că datele sunt protejate.

## După ce Android restaurează Companion {/* #after-android-restores-companion */}

Dispozitivele restaurate trebuie verificate înainte de a apărea conectate. Acreditările de asociere încă autorizate permit reconectarea fără o nouă asociere, dar restaurarea nu poate anula o revocare din StbEmu. Copiile restaurate împart aceleași autorizații; revocarea unei autorizații afectează și aceste copii.

Biblioteca afișează fișierele de arhivă finalizate care au fost efectiv restaurate. Metadatele singure nu recreează fișierele lipsă. O operație neterminată nu este trimisă automat din nou; reconectați-vă și verificați [rezultatele operațiilor](profiles.md#operation-results) când sunt disponibile.
