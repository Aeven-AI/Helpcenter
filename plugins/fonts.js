/* The site's two typefaces, declared in the page head rather than in the bundled stylesheet,
 * so the browser fetches them while the HTML is still arriving instead of after the CSS has
 * downloaded and parsed. Text then paints in Google Sans the first time, without a swap from
 * the system font (the flash of unstyled text a reload otherwise shows).
 *
 * Each locale serves the files from its own static copy (/en/fonts/, /cn/fonts/, /es/fonts/),
 * so the address is built from the locale's baseUrl. A @font-face in the bundled CSS would be
 * renamed with a webpack hash, which a preload in the head could not name.
 *
 * `font-display: block` holds text for the moment the preloaded file takes to arrive rather
 * than drawing it twice; the cached file makes every later page immediate.
 */

const FONTS = [
  {
    family: 'Google Sans Flex',
    file: 'google-sans-flex-latin-wght-normal.woff2',
    descriptors: 'font-weight: 1 1000; font-stretch: 100%;',
    /* Body text, headings and every control: needed for the first paint. */
    preload: true,
  },
  {
    family: 'Google Sans Code',
    file: 'google-sans-code-latin-wght-normal.woff2',
    descriptors: 'font-weight: 300 800;',
    /* Code only: most pages have none, so it is not fetched until one does. */
    preload: false,
  },
]

module.exports = function fonts(context) {
  const {baseUrl} = context

  return {
    name: 'aeven-fonts',

    injectHtmlTags() {
      const faces = FONTS.map(
        ({family, file, descriptors}) =>
          `@font-face{font-family:'${family}';src:url('${baseUrl}fonts/${file}') format('woff2');${descriptors}font-style:normal;font-display:block;}`,
      ).join('')

      return {
        headTags: [
          ...FONTS.filter((font) => font.preload).map(({file}) => ({
            tagName: 'link',
            attributes: {
              rel: 'preload',
              href: `${baseUrl}fonts/${file}`,
              as: 'font',
              type: 'font/woff2',
              crossorigin: 'anonymous',
            },
          })),
          {tagName: 'style', innerHTML: faces},
        ],
      }
    },
  }
}
