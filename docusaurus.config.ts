import { themes as prismThemes } from 'prism-react-renderer';

const config: Config = {
  title: 'Christianity in Tamil',
  tagline: 'Bible • History • Theology — in Tamil',
  url: 'https://www.christianityintamil.com',
  baseUrl: '/',
  favicon: 'img/favicon.ico',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  organizationName: 'christianityintamil',
  projectName: 'webapp',
  deploymentBranch: 'gh-pages', // if using GitHub Pages for hosting

  i18n: { defaultLocale: 'ta', locales: ['ta', 'en'] },
    presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },

        // ✅ GA4 via gtag
        gtag: {
          trackingID: 'G-WSNM9BKT5E',
          anonymizeIP: true,
        },
      } satisfies import('@docusaurus/preset-classic').Options,
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Christianity in Tamil',
      items: [
        { to: '/books', label: 'Books', position: 'left' },
        { to: '/videos', label: 'Videos', position: 'left' },
        { to: '/about', label: 'About', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          items: [
            {
              label: 'Share on WhatsApp',
              href: 'https://wa.me/?text=https%3A%2F%2Fwww.christianityintamil.com',
            },
            {
              label: 'Share on Facebook',
              href: 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.christianityintamil.com',
            },
            {
              label: 'Email Us',
              href: 'mailto:feedback@christianityintamil.com',
            },
          ],
        },
      ],
    },

    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
  },
};
export default config;
