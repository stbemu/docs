---
title: Copiere de siguranță și restaurare
sidebar_label: Copiere de siguranță și restaurare
---

# Copiere de siguranță și restaurare {/* #backups-and-restore */}

Biblioteca **Backups** din Companion stochează privat, pe telefon sau tabletă, copiile de siguranță JSON StbEmu finalizate. Fișierele salvate rămân disponibile offline. Această bibliotecă este separată de [copierea de siguranță Android](system-backup.md), care protejează starea proprie a Companion.

![Biblioteca copiilor de siguranță și crearea unei copii a dispozitivului](/img/companion/backup-library.png)

## Salvarea și gestionarea fișierelor {/* #save-and-manage-files */}

- **Create backup:** deschideți acțiunea **Create backup** a unui dispozitiv asociat conectat, introduceți un **Backup name** și selectați **Create backup**. Așteptați **Backup saved**.
- **Import backup:** deschideți **Backups** din meniul aplicației, selectați **Import backup** și alegeți un fișier JSON StbEmu. Importul, exportul și partajarea locale nu necesită un dispozitiv StbEmu conectat.
- **Export JSON:** selectați această acțiune pentru intrarea copiei din bibliotecă, apoi alegeți o destinație externă.
- **Share JSON:** selectați această acțiune pentru intrarea copiei din bibliotecă pentru a deschide panoul de partajare Android. Deschiderea lui nu confirmă livrarea către aplicația selectată.
- **Delete local backup:** confirmați ștergerea copiei locale respective. Dispozitivul StbEmu sursă rămâne neschimbat.

Limita JSON este **16 MiB (16,777,216 octeți)**. Fișierele importate sunt validate și își păstrează octeții originali. Un fișier importat primește eticheta **Source device unknown**; verificarea integrității nu stabilește cine l-a creat. Un export extern eșuat poate lăsa un fișier de destinație incomplet, în timp ce copiile locale existente sunt păstrate.

:::note
Fișierele copiilor de siguranță pot conține parole, date despre portaluri și identificatori de dispozitive. Exportul și partajarea păstrează aceste valori; alegeți destinația sau destinatarul ținând cont de acest lucru.
:::

## Restaurarea unei copii de siguranță {/* #restore-a-backup */}

1. Selectați **Restore backup** dintr-o intrare a bibliotecii sau din pagina acțiunilor unui dispozitiv.
2. Alegeți **Destination device**, **Backup to restore** și un **Restore mode** acceptat.
3. Selectați **Review restore**. Verificați profilurile adăugate, suprascrise și eliminate; **Changed settings**; asocierile telecomenzii; metadatele locale excluse; și câmpurile incompatibile sau blocate.
4. Bifați caseta de confirmare, apoi selectați **Apply restore**.

![Ecranul restaurării care arată comportamentul Merge](/img/companion/restore.png)

**Merge** suprascrie profilurile cu UUID-uri corespunzătoare, adaugă profiluri noi și păstrează profilurile existente numai la destinație. **Replace all** elimină și profilurile de la destinație absente din copia de siguranță. Corespondența utilizează identificatorii, nu numele profilurilor. Ambele moduri restaurează setările portabile ale aplicației și asocierile telecomenzii. Metadatele locale ale destinației, precum ID-urile locale ale rândurilor, versiunea aplicației și directorul de actualizare, sunt excluse.

:::warning
Verificați fiecare suprascriere și eliminare înainte de aplicare. Replace all înlocuiește ansamblul profilurilor; nu permite adăugarea doar a profilurilor selectate. Pentru copii selective, utilizați [transferurile de profiluri](transferring-profiles.md).
:::

## Rezultatele și aplicarea setărilor salvate {/* #results-and-applying-saved-settings */}

O previzualizare expirată necesită **Start a new attempt** și o nouă verificare. Dacă rezultatul este incert, verificați [rezultatele operațiilor](profiles.md#operation-results) înainte de a repeta restaurarea. Recuperarea poate interoga destinația chiar dacă fișierul original al copiei de siguranță nu mai este disponibil.

Setările salvate și efectele lor în timpul execuției sunt separate. Dacă sunt modificate, setările telecomenzii virtuale intră în vigoare la următoarea întrerupere/reluare normală a StbEmu, dimensiunea cache-ului necesită repornirea procesului StbEmu, iar limba poate recrea activitatea aplicației. Indicatorul de compatibilitate UPnP nu comută starea UPnP în execuție, nici după repornire. **Check result** nu reîncearcă aceste actualizări în timpul execuției.
