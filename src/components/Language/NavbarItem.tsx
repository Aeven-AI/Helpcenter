/* The header's language switch as a navbar item of its own (`custom-language`, registered in
 * src/theme/NavbarItem/ComponentTypes.tsx), so it is part of the page Docusaurus renders on
 * the server: the globe is in the HTML from the first paint and stays mounted across
 * client-side navigation, rather than being added after hydration and popping in.
 *
 * The drawer has no copy: on a narrow screen the globe stays in the bar.
 */

import type {ReactNode} from 'react'
import {useLocation} from '@docusaurus/router'
import Language from './index'

export interface LanguageNavbarItemProps {
  /** Set by the theme when the item is drawn inside the mobile drawer. */
  mobile?: boolean
}

export default function LanguageNavbarItem({mobile}: LanguageNavbarItemProps): ReactNode {
  const {pathname} = useLocation()

  if (mobile) return null

  return (
    <div className="navbar__item" data-language-switcher="">
      <Language pathname={pathname} />
    </div>
  )
}
