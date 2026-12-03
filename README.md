This repository contains the official documentation website for the StbEmu Android application.
The documentation website is available at [docs.stbemu.com](https://docs.stbemu.com).

## Documentation versions

Use the version selector in the navigation bar to switch between **Latest** (the redesigned Settings interface) and **Legacy** (the previous interface). Both versions are available in English, Ukrainian, Spanish, Brazilian Portuguese, Russian, German, French, Turkish, Arabic, Polish, Italian, Indonesian, Simplified Chinese, Vietnamese, Hindi, Japanese, Korean, Greek, Dutch, Swedish, Bulgarian, European Portuguese, Norwegian Bokmål, Croatian, Romanian, Czech, Hungarian, Serbian, Hebrew, Slovak, Danish, Finnish, Persian, and Albanian. Arabic, Hebrew, and Persian use a right-to-left layout.

The **StbEmu Companion** category in Latest covers the phone/tablet app, including pairing, remote control, profiles, transfers, backup files, app settings, and Android system backup. Its guides are translated into every site language.

Latest uses the main URLs, such as `/settings/` and `/uk/settings/`. Legacy uses `/legacy/settings/` and `/uk/legacy/settings/`.

See [AGENTS.md](AGENTS.md) for documentation editing and localization instructions.

Run `npm run build` to build all languages and both versions, then `npm run serve -- --port 3000` to preview them together locally.

The GitHub Pages workflow checks each published locale homepage and sitemap after deployment. To run the same check manually after building, use `python3 scripts/check_deployed_docs.py build`. The check compares the live site with your local build, so run it against the deployed revision.
