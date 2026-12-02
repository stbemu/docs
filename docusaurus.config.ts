import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const footnoteTranslations: Record<string, {label: string; backLabel: string}> = {
  ro: {label: 'Note de subsol', backLabel: 'Înapoi la referință'},
  cs: {label: 'Poznámky pod čarou', backLabel: 'Zpět na odkaz'},
  hu: {label: 'Lábjegyzetek', backLabel: 'Vissza a hivatkozáshoz'},
  sr: {label: 'Фусноте', backLabel: 'Назад на референцу'},
  he: {label: 'הערות שוליים', backLabel: 'חזרה להפניה'},
  sk: {label: 'Poznámky pod čiarou', backLabel: 'Späť na odkaz'},
  da: {label: 'Fodnoter', backLabel: 'Tilbage til henvisningen'},
  fi: {label: 'Alaviitteet', backLabel: 'Takaisin viittaukseen'},
  fa: {label: 'پانویس‌ها', backLabel: 'بازگشت به ارجاع'},
  sq: {label: 'Shënime në fund të faqes', backLabel: 'Kthehu te referenca'},
};
const footnotes = footnoteTranslations[process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en'];

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'StbEmu',
  tagline: 'StbEmu for Android',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://stbemu.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'stbemu', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.

  onBrokenLinks: 'throw',

  markdown: {
    remarkRehypeOptions: footnotes
      ? {footnoteLabel: footnotes.label, footnoteBackLabel: footnotes.backLabel}
      : undefined,
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'es', 'pt-BR', 'ru', 'de', 'fr', 'tr', 'ar', 'pl', 'it', 'id', 'zh-Hans', 'vi', 'hi', 'ja', 'ko', 'el', 'nl', 'sv', 'bg', 'pt-PT', 'nb', 'hr', 'ro', 'cs', 'hu', 'sr', 'he', 'sk', 'da', 'fi', 'fa', 'sq'],
    localeConfigs: {
      ar: {direction: 'rtl'},
      he: {direction: 'rtl'},
      fa: {direction: 'rtl'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          lastVersion: 'current',
          versions: {
            current: {label: 'Latest', path: '', banner: 'none'},
            legacy: {label: 'Legacy', path: 'legacy', banner: 'none'},
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/stbemu.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'StbEmu',
      logo: {
        alt: 'StbEmu logo',
        src: 'img/logo.svg',
      },
      items: [
        /*
        {
          type: 'docSidebar',
          sidebarId: 'docSidebarId',
          position: 'left',
          label: 'Tutorial',
        },*/
        {
          href: 'https://github.com/stbemu/docs',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        /*{
          title: 'Docs',
          items: [
            {
              label: 'Tutorial',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
          ],
        },
        */
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Maksym Vasylchuk. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
