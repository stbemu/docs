---
id: faq
title: Întrebări frecvente
sidebar_label: Întrebări frecvente
---

import FAQ from '@site/src/components/FAQ';

# Întrebări frecvente {/* #faq */}

<FAQ id="google-play-pay-again" question="Am plătit pentru StbEmu Pro pe Google Play, dar nu pot descărca aplicația. Google Play îmi cere să plătesc din nou">
    Aceasta este o problemă cunoscută a Google Play. Așteptați până la 24 de ore pentru procesarea plății și actualizarea datelor pe dispozitivele dvs.
    Puteți și să deschideți un browser web pe computer sau pe dispozitivul mobil, să accesați [Google Play](https://play.google.com/store),
    să căutați StbEmu Pro ([link direct](https://play.google.com/store/apps/details?id=com.mvas.stb.emu.pro))
    și să instalați aplicația de la distanță pe dispozitivele dvs.
</FAQ>

<FAQ id="volume-level-resets-on-playback-start" question="Aplicația resetează volumul când schimb canalele">
    Aceasta este o problemă cunoscută pe unele dispozitive Sony, Philips și Xiaomi. Poate afecta și alte dispozitive.

    Pentru a o rezolva, configurați aplicația să utilizeze volumul sistemului (global):
    accesați [Settings](settings/index.md) > [Common settings](settings/common_settings.md) și activați ***Always use system volume level***.
    Reîncărcați portalul activ din meniul aplicației pentru a aplica modificările.
</FAQ>

<FAQ id="customize-portal-ui" question="Cum pot personaliza interfața portalului? Nu îmi plac culorile sau pictogramele">
    Portalurile sunt găzduite pe serverele furnizorului dvs. IPTV. Puteți personaliza interfața numai dacă furnizorul oferă această opțiune.
    Majoritatea portalurilor nu permit personalizarea interfeței, așa că numai furnizorul IPTV le poate schimba aspectul.
</FAQ>

<FAQ id="channels-disappear-from-favorites" question="Canalele dispar din Favorite când reîncarc portalul sau nu le pot reordona">
    Toate listele de canale, inclusiv favoritele, sunt stocate pe serverele furnizorului dvs. IPTV. Dacă aplicația nu încarcă favoritele
    sau le încarcă în altă ordine, portalul nu a fost configurat corect de furnizor.
    Numai furnizorul poate rezolva această problemă.
</FAQ>

<FAQ id="channels-buffer" question="Canalele se întrerup frecvent pentru încărcare în timpul redării">
    Încărcarea frecventă în memorie tampon înseamnă de obicei că legătura dvs. de rețea sau cea a furnizorului IPTV nu este suficient de stabilă ori rapidă
    pentru a transmite video către dispozitiv. Dacă sunteți sigur că legătura dvs. funcționează corect, raportați problema furnizorului IPTV.
</FAQ>

<FAQ id="m3u-support" question="Aplicația acceptă liste de redare M3U?">
    StbEmu nu acceptă M3U sau alte liste de redare. Acceptă numai portaluri concepute pentru dispozitive MAG.
</FAQ>

<FAQ id="cannot-create-or-restore-backups" question="Nu pot crea sau restaura o copie de siguranță în aplicație">
    Această funcție funcționează corect în prezent numai pe Android 10 și versiunile anterioare. Începând cu Android 11, aplicațiile pot citi și scrie fișiere
    implicit numai în propriile dosare. Pot solicita permisiunea de a accesa alte dosare, dar acest lucru nu funcționează pe unele
    dispozitive Android TV și decodoare (STB). Problemele de bază nu vor fi remediate:
    [1](https://issuetracker.google.com/issues/71327396), [2](https://issuetracker.google.com/issues/202985150).

    Dacă dispozitivul dvs. este afectat, nu veți putea crea sau restaura copii de siguranță pe el.
</FAQ>
