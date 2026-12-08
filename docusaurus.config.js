// The public MiniSynth website (https://belfer.github.io/minisynth-docs/).
//
// This folder is the source; tools/publish_docs.py adds the generated parts (docs/,
// sidebars.json, src/css/palette.css, src/pages/license.md) and copies it all into the public minisynth-docs
// repository, whose workflow builds and deploys it. Released versions of the docs
// (versioned_docs/, versions.json) only exist there: they're added by the release
// workflow and never rewritten.
//
// Only released docs are public. Until the first release, the current docs are shown.

const fs = require('fs');
const path = require('path');
const { themes } = require('prism-react-renderer');

const versionsFile = path.join(__dirname, 'versions.json');
const versions = fs.existsSync(versionsFile) ? JSON.parse(fs.readFileSync(versionsFile, 'utf8')) : [];
const released = versions.length > 0;

const repo = 'https://github.com/Belfer/minisynth-docs';
// Tips: MiniSynth stays free, and people who want to can support it here.
const sponsor = 'https://github.com/sponsors/Belfer';

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'MiniSynth',
  tagline: 'A modular, polyphonic synthesizer. Patch it, play it, put it in your DAW.',
  favicon: 'img/logo.svg',
  url: 'https://belfer.github.io',
  baseUrl: '/minisynth-docs/',
  organizationName: 'Belfer',
  projectName: 'minisynth-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    // .md files are plain CommonMark (no MDX), like the Docsify docs they come from.
    format: 'detect',
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  // The AI context file of the docs the site shows (the latest release's, or the current one).
  customFields: {
    aiContextPath: `ai/${released ? versions[0] : 'current'}/minisynth-ai-context.md`,
    sponsorUrl: sponsor,
  },

  // Fades between the light and dark themes when the toggle is used, and counts page views.
  clientModules: ['./src/clientModules/themeFade.js', './src/clientModules/goatcounter.js'],

  // Page views (privacy friendly: no cookies, no personal data). See src/clientModules/goatcounter.js.
  scripts: [{ src: 'https://gc.zgo.at/count.js', async: true, 'data-goatcounter': 'https://minisynth.goatcounter.com/count' }],

  plugins: [
    // /latest.json: the latest full release, which the app checks once a day for a newer
    // version (src/runtime/update_check.cpp). Written from the same release list as the
    // download page, so it changes when the site redeploys after a release. With no
    // release yet, it has no version and the app reports nothing.
    function latestJson() {
      return {
        name: 'latest-json',
        async postBuild({ outDir }) {
          const file = path.join(__dirname, 'src', 'data', 'releases.json');
          const list = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
          const latest = list.find((r) => !r.prerelease);
          const body = latest
            ? { version: latest.version, date: latest.date, url: 'https://belfer.github.io/minisynth-docs/download', notes: latest.url }
            : { version: null };
          fs.writeFileSync(path.join(outDir, 'latest.json'), JSON.stringify(body, null, 2) + '\n');
        },
      };
    },
  ],

  staticDirectories: ['static', ...(fs.existsSync(path.join(__dirname, 'versioned_static')) ? ['versioned_static'] : [])],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          includeCurrentVersion: !released,
          versions: released ? {} : { current: { label: 'Unreleased' } },
        },
        blog: false,
        theme: { customCss: ['./src/css/palette.css', './src/css/custom.css'] },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      { hashed: true, docsRouteBasePath: 'docs', indexBlog: false, highlightSearchTermsOnTargetPage: true },
    ],
  ],

  headTags: [
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;600;700&family=Roboto+Mono:wght@400;500&display=swap',
      },
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', respectPrefersColorScheme: false },
      docs: { sidebar: { hideable: true } },
      navbar: {
        title: 'MiniSynth',
        logo: { alt: 'MiniSynth', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
          { to: '/download', label: 'Download', position: 'left' },
          { type: 'docsVersionDropdown', position: 'right' },
          { href: `${repo}/releases`, label: 'Releases', position: 'right' },
          { href: sponsor, label: 'Sponsor', position: 'right' },
        ],
      },
      footer: {
        links: [
          {
            title: 'Get started',
            items: [
              { label: 'Download', to: '/download' },
              { label: 'Installing', to: '/docs/getting-started/install' },
              { label: 'Your first synth', to: '/docs/getting-started/first-synth' },
            ],
          },
          {
            title: 'Learn',
            items: [
              { label: 'Node reference', to: '/docs/nodes' },
              { label: 'Patching recipes', to: '/docs/guides/recipes' },
              { label: 'Making synths with an AI', to: '/docs/guides/ai' },
            ],
          },
          {
            title: 'Project',
            items: [
              { label: 'All releases', href: `${repo}/releases` },
              { label: 'Release checksums', href: `${repo}/releases/latest` },
              { label: 'Report a bug', href: `${repo}/issues` },
              { label: 'Licence', to: '/license' },
              { label: 'Contact', to: '/contact' },
              { label: 'Sponsor MiniSynth', href: sponsor },
            ],
          },
        ],
        // HTML: one statement per line (styled in custom.css).
        copyright: [
          'Copyright © 2026 Conor Damery',
          'MiniSynth is free to use and provided as is, without warranty.',
          'VST is a registered trademark of Steinberg Media Technologies GmbH.',
        ].map((line) => `<span class="footer__copyright-line">${line}</span>`).join(''),
      },
      prism: { theme: themes.github, darkTheme: themes.oneDark },
    }),
};
