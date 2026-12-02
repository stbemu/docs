---
title: Telecomandă
sidebar_label: Telecomandă
---

# Telecomandă {/* #remote-control */}

Deschideți un dispozitiv conectat și selectați **Remote control**. Acțiunea apare numai dacă dispozitivul acceptă introducerea autorizată de la distanță. Aceste controale operează StbEmu și portalul său; sunt separate de serviciul MAG mai vechi descris în [Legacy remote](../settings/common_settings.md#legacy-remote).

![Telecomandă derulabilă cu taste colorate și butoane de direcție](/img/companion/remote-control.png)

Atingeți un buton pentru acțiunea normală. Țineți-l apăsat pentru o acțiune lungă sau pentru apăsări repetate, unde sunt acceptate. Eliberați-l pentru a opri apăsarea. Butoanele disponibile și comportamentul apăsării prelungite depind de dispozitiv; nu toate tastele acceptă repetarea. Derulați pentru celelalte controale, inclusiv tastele de redare, volum, canale și numerice.

Este activ un singur gest de tastă la un moment dat. Părăsirea paginii telecomenzii sau a aplicației, pierderea conexiunii ori a autorizării anulează introducerea activă. Comenzile de la distanță nu sunt retrimise după reconectare: reconectați-vă și apăsați din nou intenționat.

## Interpretarea feedbackului {/* #read-the-feedback */}

Feedbackul local la atingere/apăsare prelungită înseamnă că Companion a recunoscut gestul. **Awaiting device confirmation** înseamnă că rezultatul este încă în așteptare. **Device accepted input** confirmă că StbEmu a acceptat comanda, fără a confirma neapărat finalizarea unei acțiuni a canalului sau portalului.

Pentru **Input target unavailable**, verificați conexiunea. Pentru **Authorization expired. Pair again.**, afișați un cod nou în StbEmu și introduceți-l în Companion. Dacă o acțiune nu mai este acceptată, nu o mai folosiți și verificați controalele disponibile. Reconectați-vă dacă introducerea rămâne indisponibilă.

Modificați vibrațiile telecomenzii în **Settings > Interface > Remote control haptic feedback**. Acestea sunt independente de **UI haptic feedback**; feedbackul vizual rămâne disponibil când vibrațiile sunt oprite.
