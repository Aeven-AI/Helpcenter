/* The theme's navbar item types plus the site's own: `custom-language`, the header's language
 * switch (src/components/Language/NavbarItem.tsx). Docusaurus requires a custom type to start
 * with `custom-`.
 */

import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes'
import LanguageNavbarItem from '@site/src/components/Language/NavbarItem'

export default {
  ...ComponentTypes,
  'custom-language': LanguageNavbarItem,
}
