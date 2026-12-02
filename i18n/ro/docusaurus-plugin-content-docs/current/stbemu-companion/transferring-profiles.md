---
title: Transferul profilurilor și setărilor
sidebar_label: Transferuri de profiluri
---

# Transferul profilurilor și setărilor {/* #transferring-profiles-and-settings */}

Utilizați un transfer pentru a copia conținutul selectat direct între două instalări StbEmu asociate diferite. Ambele trebuie să fie conectate și să accepte acțiunile alese pentru sursă și destinație. Pentru o copie în aceeași instalare, utilizați [Copy profile > This device](profiles.md#copy-a-profile).

![Ecranul transferului așteaptă o destinație compatibilă](/img/companion/transfer.png)

## Selectarea și verificarea {/* #select-and-review */}

1. Deschideți dispozitivul sursă și selectați **Transfer to another device**.
2. Alegeți **Destination device**. Dacă nu există niciunul disponibil, reveniți la **Devices**, conectați un alt dispozitiv asociat și încercați din nou.
3. Selectați **Application settings and remote mappings**, profiluri sau ambele. Pentru profiluri, alegeți **Do not copy profiles**, **All profiles** sau **Choose individual profiles**. Trebuie selectată cel puțin o categorie.
4. Selectați **Review transfer**. Verificați profilurile noi, modificările setărilor, efectele asupra asocierilor telecomenzii, schimbările profilului activ, excluderile și incompatibilitățile.
5. Selectați **I confirm these changes**, apoi **Confirm transfer**.

Selecția individuală necesită o listă completă și actuală a profilurilor sursă. Dacă un profil selectat dispare, utilizați **Refresh** pentru a verifica lista, apoi debifați explicit profilurile care încă lipsesc. Reîncărcarea nu elimină și nu înlocuiește în mod tacit profilurile selectate.

## Ce se modifică {/* #what-changes */}

Profilurile transferate sunt copii noi, cu identități noi la destinație. Profilurile existente la destinație sunt păstrate. Adresele MAC, numerele de serie, identificatorii dispozitivelor și celelalte valori ale profilurilor sunt păstrate, așa că o copie nu creează un abonament nou sau o nouă autorizare din partea furnizorului. Acest flux nu oferă alegerea **Merge**/**Replace all**; modurile respective aparțin [restaurării unei copii de siguranță](backups.md#restore-a-backup).

Transferurile numai de profiluri păstrează setările aplicației, asocierile telecomenzii și selecția activă de la destinație. Transferurile numai de setări păstrează profilurile și selecția activă de la destinație. Când copiați ambele categorii, profilul activ al sursei devine activ prin noua sa copie numai dacă profilul respectiv este inclus; altfel se păstrează selecția activă a destinației.

Setările aplicației includ preferințele StbEmu portabile și asocierile tastelor telecomenzii, nu limba/tema Companion, autorizațiile de asociere, identitatea serviciului sau istoricul operațiilor. Valorile neacceptate sunt raportate, nu eliminate tacit. Verificați setările legate de parole și celelalte setări suprascrise înainte de confirmare. Unele setări salvate necesită o schimbare a ciclului de viață StbEmu sau repornirea sa; consultați [aplicarea setărilor salvate](backups.md#results-and-applying-saved-settings).

După ce Companion raportează verificarea instantaneului sursei, încercarea respectivă poate continua dacă sursa se deconectează. Transferul nu creează o intrare permanentă în biblioteca de copii de siguranță. Pentru rezultate incerte sau anulare, utilizați [rezultatele operațiilor](profiles.md#operation-results).
