import type {Config} from '@docusaurus/types'
import type {PluginOptions as SearchOptions} from '@easyops-cn/docusaurus-search-local'
import {themes as prismThemes} from 'prism-react-renderer'

const baseUrl = '/'

const config: Config = {
  title: 'Help center',
  tagline: 'You bring the idea. Æven finds the way.',
  favicon: 'img/favicon.svg',

  url: 'https://helpcenter.aeven.io',
  baseUrl,

  organizationName: 'Aeven-AI',
  projectName: 'helpcenter',

  /* A visit that names no language lands in the visitor's own language
     (languageDetection.ts), the header's switch is the `custom-language` navbar item, and the
     site root is written by plugins/root-redirect.js; the root's robots.txt, sitemap index
     and llms.txt by plugins/root-crawl.js. */
  plugins: [
    /* The typefaces, declared and preloaded in the page head so a reload never flashes the
       system font. */
    require.resolve('./plugins/fonts.js'),
    require.resolve('./plugins/root-redirect.js'),
    require.resolve('./plugins/root-crawl.js'),
    /* Per locale: /<locale>/llms.txt (an index of every page), /<locale>/llms-full.txt (every
       page's text in one file) and a .md copy beside each page, for AI agents and assistants. */
    [
      'docusaurus-plugin-llms',
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: true,
        excludeImports: true,
        removeDuplicateHeadings: true,
        title: 'Æven Help center',
        description:
          'How to use Æven, the AI that works on your computer and in your connected apps and builds websites, web apps and phone apps: getting started, building apps, folders, conversations, approvals, memory, skills, models, bots, connectors and your account.',
        logLevel: 'quiet',
      },
    ],
  ],

  clientModules: [
    require.resolve('./src/clientModules/languageDetection.ts'),
  ],

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    /* Every language carries its own segment, English included, so a page always says which
       language it is: /en/, /cn/, /es/. The site root answers with the browser's language
       and falls back to English (see plugins/root-redirect.js). Chinese keeps htmlLang
       `zh-Hans`, the correct tag, while its address stays short. */
    locales: ['en', 'cn', 'es'],
    localeConfigs: {
      en: {label: 'English', direction: 'ltr', htmlLang: 'en', baseUrl: '/en/'},
      cn: {label: '中文', direction: 'ltr', htmlLang: 'zh-Hans', baseUrl: '/cn/'},
      es: {label: 'Español', direction: 'ltr', htmlLang: 'es', baseUrl: '/es/'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/docs',
          showLastUpdateTime: false,
        },
        blog: false,
        pages: {},
        /* The search page has no content of its own to index. */
        sitemap: {ignorePatterns: ['/**/search']},
        theme: {
          customCss: ['./src/css/tokens.css', './src/css/custom.css'],
        },
      },
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexPages: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: false,
        searchBarShortcutHint: true,
        searchResultLimits: 8,
      } satisfies SearchOptions,
    ],
  ],

  themeConfig: {
    /* The card a shared link shows, the same one aeven.io uses. */
    image: 'img/og-card.jpg',
    metadata: [{name: 'twitter:card', content: 'summary_large_image'}],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      /* The mark alone signs the header; the browser title stays "Help center". */
      hideOnScroll: false,
      logo: {
        alt: 'Æven help center',
        src: 'img/mark.svg',
        width: 26,
        height: 23,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'help',
          position: 'left',
          label: 'Guides',
        },
        {
          to: '/docs/apps/build-an-app',
          position: 'left',
          label: 'Build apps',
        },
        {
          to: '/docs/tips/everything-aeven-can-do',
          position: 'left',
          label: 'Tips and tricks',
        },
        {
          to: '/docs/help/troubleshooting',
          position: 'left',
          label: 'Fix a problem',
        },
        {
          href: 'https://aeven.io',
          label: 'Æven',
          position: 'right',
        },
        {
          href: 'https://github.com/Aeven-AI/Aeven',
          label: 'GitHub',
          position: 'right',
        },
        /* The language switch, rendered with the page so it never pops in after load
           (src/components/Language/NavbarItem.tsx). */
        {
          type: 'custom-language',
          position: 'right',
        },
      ],
    },
    /* The footer is a component of the site's own (src/theme/Footer) — its content lives
       there, not here, so the two cannot drift apart. */
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'json'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  },
}

export default config
