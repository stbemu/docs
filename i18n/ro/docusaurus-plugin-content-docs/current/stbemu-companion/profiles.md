---
title: Gestionarea profilurilor
sidebar_label: Profiluri
---

# Gestionarea profilurilor {/* #managing-profiles */}

Deschideți un dispozitiv conectat și selectați **Profiles**. Lista afișează numele profilurilor, identificatorii (UUID) și adresele disponibile ale portalurilor. Selectați un profil pentru a-i examina setările. Utilizați **Load more** pentru pagini suplimentare și **Refresh** pentru date actuale. Acțiunile depind de permisiunile acceptate de dispozitiv.

## Crearea, editarea și ștergerea {/* #create-edit-and-delete */}

- Selectați **Create profile** din listă. Câmpurile de creare acceptate includ **Name** și **Portal URL**. Câmpurile nemodificate folosesc valorile implicite StbEmu.
- Deschideți un profil și selectați **Edit profile** pentru a modifica câmpurile editabile acceptate. Se schimbă numai câmpurile editate; setările suplimentare păstrate de dispozitiv rămân intacte.
- Selectați **Delete profile** pentru a pregăti ștergerea. Verificați orice schimbare a profilului activ sau profilul de înlocuire înainte de confirmare.

Selectați **Review changes**, examinați previzualizarea și avertismentele, apoi selectați **Confirm changes** sau **Confirm deletion**. Prima acțiune nu salvează și nu șterge imediat profilul. Modificările incompatibile nu pot fi confirmate. Dacă profilul sau câmpurile disponibile se schimbă în timpul editării, reîncărcați și verificați din nou.

Pentru semnificația câmpurilor profilului StbEmu, consultați [Profiluri STB](../settings/profiles.md).

## Copierea unui profil {/* #copy-a-profile */}

Deschideți un profil și selectați **Copy profile**. Alegeți **This device** pentru o copie pe același dispozitiv, apoi verificați și confirmați modificările. Copia are o identitate nouă; nu o identificați numai după nume. **Edit copied profile**, când este disponibil după reușită, deschide copia returnată, nu originalul.

Alegerea altui dispozitiv asociat eligibil deschide [fluxul ghidului de transfer](transferring-profiles.md) cu profilul respectiv selectat.

## Rezultatele operațiilor {/* #operation-results */}

Dacă legătura eșuează sau rezultatul este incert, deschideți **Recent operation results** al dispozitivului și utilizați **Check result** înainte de a începe altă modificare. Verificarea rezultatului necesită o conexiune autorizată și interoghează operația inițială; nu trimite modificarea din nou. Acest lucru se aplică și [transferurilor](transferring-profiles.md) și [restaurărilor copiilor de siguranță](backups.md).

O previzualizare expirată necesită o nouă verificare explicită. Anularea poate avea loc simultan cu salvarea, așa că citiți rezultatul final, fără a presupune că **Cancel operation** a anulat modificările. **Changes saved on the device** confirmă datele salvate; aplicarea lor în timpul execuției poate fi încă în așteptare. Verificarea unui rezultat nu reîncearcă aplicarea, iar un profil copiat care a fost șters nu este recreat prin verificarea istoricului său.
