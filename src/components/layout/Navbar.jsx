import { useEffect, useRef, useState } from 'react'
import MegaMenu from './MegaMenu'
import Pill from '../ui/Pill'
import LiveDot from '../ui/LiveDot'
import useNavTone from '../../hooks/useNavTone'
import useMediaQuery from '../../hooks/useMediaQuery'
import { CALL_URL, industriesMenu, navItems, servicesMenu, solutionsMenu } from '../../data/nav'

const menus = { services: servicesMenu, solutions: solutionsMenu, industries: industriesMenu }

export default function Navbar() {
  const ref = useRef(null)
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  const tone = useNavTone(ref, isDesktop ? 72 / 56 : 1)
  const [drawer, setDrawer] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)

  // lock page scroll while the mobile drawer is open; close it when the layout switches to desktop
  useEffect(() => {
    document.documentElement.style.overflow = drawer && !isDesktop ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [drawer, isDesktop])

  useEffect(() => {
    if (isDesktop) {
      setDrawer(false)
      setOpenMenu(null)
    }
  }, [isDesktop])

  const closeDrawer = () => setDrawer(false)
  const light = tone.light
  // white buttons on the dark bar; dark buttons over light sections and in the mobile drawer
  const btnVariant = isDesktop && !light ? 'light' : 'dark'
  const btnCls = `${btnVariant === 'dark' ? '[&_img]:invert' : ''} ${isDesktop ? '' : 'h-[60px] text-[1.0625rem]'}`

  return (
    <nav
      ref={ref}
      aria-label="Primary"
      style={{ '--nav-bg': tone.bg }}
      className={`sticky top-0 z-50 flex h-14 items-center justify-between bg-[var(--nav-bg)] transition-[color,background-color] duration-[350ms] desk:z-30 desk:h-[3.5em] desk:items-start desk:bg-transparent desk:before:pointer-events-none desk:before:fixed desk:before:inset-x-0 desk:before:bottom-0 desk:before:top-[4.5em] desk:before:-z-20 desk:before:bg-black/60 desk:before:opacity-0 desk:before:transition-opacity desk:before:duration-[350ms] desk:before:content-[''] desk:has-[.nav-dd:hover]:before:opacity-100 desk:has-[.nav-dd:focus-within]:before:opacity-100 desk:after:absolute desk:after:inset-x-0 desk:after:top-0 desk:after:-z-10 desk:after:h-[4.5em] desk:after:bg-[var(--nav-bg)] desk:after:transition-[background-color] desk:after:duration-[350ms] desk:after:content-[''] ${light ? 'text-charcoal' : 'text-white'}`}
    >
      <a href="#top" aria-label="Almost Human" className="flex h-14 min-w-px flex-1 items-center pl-1 desk:h-[4.5em] desk:flex-[1_0_0] desk:pl-0">
        <img
          src="/assets/header/nav-logo-3.svg"
          alt="Almost Human"
          width="127.729"
          height="56"
          className={`h-12 w-[110px] transition-[filter] duration-[350ms] desk:h-[3.5em] desk:w-[7.9831em] ${light ? 'brightness-[.13]' : ''}`}
        />
      </a>

      <button
        type="button"
        aria-expanded={drawer}
        aria-controls="nav-links"
        onClick={() => setDrawer((v) => !v)}
        className={`flex h-14 items-center gap-2.5 border-0 bg-transparent px-5 text-sm font-medium desk:hidden ${light && !drawer ? 'text-charcoal' : drawer ? 'text-charcoal' : 'text-white'}`}
      >
        <span>Menu</span>
        <i
          aria-hidden="true"
          className={`relative block transition-transform duration-300 ${drawer ? 'h-0 w-4 rotate-45 border-t-[1.5px] border-current' : 'h-2 w-4 border-y-[1.5px] border-current'}`}
        >
          {drawer && <span className="absolute -inset-x-[1.5px] -top-[1.5px] -rotate-90 border-t-[1.5px] border-current" />}
        </i>
      </button>

      <div
        id="nav-links"
        className={`${drawer ? 'fixed inset-x-0 bottom-0 top-14 z-[49] flex flex-col items-stretch overflow-y-auto bg-white pb-6 text-charcoal' : 'hidden'} desk:static desk:z-auto desk:flex desk:h-[4.5em] desk:flex-row desk:items-center desk:overflow-visible desk:bg-transparent desk:pb-0 desk:pr-[1.5em] ${light ? 'desk:text-charcoal' : 'desk:text-white'}`}
      >
        {navItems.map((item) => {
          const menu = menus[item.menu]
          const open = openMenu === item.menu
          const itemCls =
            'group/item flex h-[60px] w-full items-center justify-between gap-1 border-0 bg-white px-5 text-lg font-medium text-charcoal hover:bg-page desk:h-[4.5em] desk:w-auto desk:justify-center desk:bg-transparent desk:p-[1.25em] desk:text-[0.875em] desk:leading-6 desk:text-[inherit] desk:hover:bg-transparent whitespace-nowrap'
          const label = (
            <span className="t underline-offset-[7px] decoration-1 desk:group-hover/item:underline desk:group-hover/dd:underline desk:group-focus-within/dd:underline">
              {item.label}
            </span>
          )

          if (!menu) {
            return (
              <a key={item.label} href={item.href} onClick={closeDrawer} className={itemCls}>
                {label}
              </a>
            )
          }

          return (
            <div key={item.label} className="nav-dd group/dd block w-full desk:w-auto">
              <a
                href={item.href}
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls={`mega-${item.menu}`}
                onClick={(e) => {
                  if (isDesktop) return
                  e.preventDefault()
                  setOpenMenu(open ? null : item.menu)
                }}
                className={`${itemCls} ${open ? 'bg-page' : ''}`}
              >
                {label}
                <img
                  src="/assets/header/nav-chevron.svg"
                  alt=""
                  width="16"
                  height="16"
                  className={`size-[18px] transition-transform duration-300 desk:hidden ${open ? '-rotate-90' : 'rotate-90'}`}
                />
              </a>
              <MegaMenu
                id={`mega-${item.menu}`}
                open={open}
                columns={menu.columns}
                all={menu.all}
              />
            </div>
          )
        })}

        <div className="mx-5 mt-6 flex flex-col gap-3 desk:m-0 desk:ml-[0.25em] desk:flex-row desk:items-center desk:gap-[0.5em]">
          <Pill
            size="sm"
            variant={btnVariant}
            href={CALL_URL}
            target="_blank"
            rel="noopener"
            lead={<LiveDot className="size-[1.7143em]" />}
            icon="/assets/header/nav-arrow-dark.svg"
            className={`${btnCls} desk:pl-[0.5714em]`}
          >
            Book a 30-min call
          </Pill>
          <Pill
            size="sm"
            variant={btnVariant}
            href="#brief"
            onClick={closeDrawer}
            icon="/assets/header/nav-arrow-dark.svg"
            className={btnCls}
          >
            Send a brief
          </Pill>
        </div>
      </div>
    </nav>
  )
}
