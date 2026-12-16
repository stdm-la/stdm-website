'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { businessUnitRoutes } from '@/appData/services'
import { useTranslation } from '@/hooks/useTranslation'
import useOutsideClick from '@/hooks/useOutsideClick'
import { BurgerIcon, ChevronRightIcon, CloseIcon } from '../../utils/icons'
import LanguageSwitcher from './LanguageSwitcher'
import Logo from './Logo'

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const pathname = usePathname()
  const { t } = useTranslation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)

  const serviceItems = [
    { label: t('nav.technology'), href: businessUnitRoutes.technology },
    { label: t('nav.digital'), href: businessUnitRoutes.digital },
    { label: t('nav.equipment'), href: businessUnitRoutes.equipment },
  ]

  const mainNavItems = [
    { label: t('nav.solutions'), href: '/#solutions' },
    { label: t('nav.projects'), href: '/projects' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.contact'), href: '/contact' },
  ]

  const toggleMenu = () => {
    setIsVisible(!isVisible)
    setServicesOpen(false)
  }

  const closeServices = useCallback(() => setServicesOpen(false), [])
  const servicesRef = useOutsideClick(closeServices)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setIsVisible(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!isVisible) return
    const toggle = toggleRef.current
    const menu = menuRef.current
    if (!toggle || !menu) return

    const focusable = () =>
      [toggle, ...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
        (el) => el === toggle || el.offsetParent !== null,
      )

    focusable()[1]?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsVisible(false)
        setServicesOpen(false)
        toggle.focus()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusable()
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isVisible])

  const isActive = (href: string) =>
    href.startsWith('/#') ? pathname === '/' && false : pathname === href

  const linkClass = (href: string) =>
    `text-primary-content hover:text-neutral cursor-pointer whitespace-nowrap transition-all duration-150 ${
      isActive(href) ? 'text-neutral' : ''
    }`

  return (
    <nav
      className={`bg-primary/95 border-border relative z-[1000] border-b backdrop-blur-md transition-[height] duration-300 ${
        compact ? 'h-16' : 'h-24 md:h-28'
      }`}
    >
      <div className="mx-auto flex h-full w-dvw max-w-[1200px] items-center justify-between gap-4 px-4 py-1">
        <Link href="/" className="shrink-0 cursor-pointer">
          <Logo
            width={320}
            height={56}
            className={`transition-[height] duration-300 ${compact ? 'h-8' : 'h-12 md:h-14'}`}
          />
        </Link>

        <div className="shrink-0 md:hidden">
          <button
            ref={toggleRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={isVisible}
            aria-controls="mobile-navigation"
            aria-label={isVisible ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {isVisible ? (
              <CloseIcon className="text-primary-content size-6" />
            ) : (
              <BurgerIcon className="text-primary-content size-6" />
            )}
          </button>
        </div>

        <ul
          id="mobile-navigation"
          ref={menuRef}
          className={`${isVisible ? 'flex' : 'hidden'} animate-fade-in bg-primary absolute top-full left-0 z-10 h-dvh w-dvw flex-col overflow-y-auto md:static md:top-0 md:flex md:h-full md:w-auto md:flex-1 md:flex-row md:items-center md:justify-end md:gap-1 md:overflow-visible lg:gap-2`}
        >
          {/* Mobile: flat service links */}
          {serviceItems.map(({ label, href }) => (
            <li
              key={href}
              onClick={toggleMenu}
              className="flex items-center border-b px-4 text-2xl md:hidden"
            >
              <Link href={href} className={`${linkClass(href)} w-full py-7`}>
                {label}
              </Link>
            </li>
          ))}

          {/* Desktop: Services dropdown */}
          <li className="relative hidden md:flex md:items-center">
            <div ref={servicesRef} className="relative">
              <button
                type="button"
                className={`${linkClass('')} flex items-center gap-1 px-2 py-0 text-sm lg:px-3 lg:text-base`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                {t('nav.services.label')}
                <ChevronRightIcon
                  className={`size-4 shrink-0 transition-transform ${servicesOpen ? 'rotate-90' : ''}`}
                />
              </button>
              {servicesOpen && (
                <ul className="border-border bg-secondary absolute top-full left-0 z-50 mt-2 min-w-[220px] rounded-lg border p-2 shadow-xl">
                  {serviceItems.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setServicesOpen(false)}
                        className={`${linkClass(href)} block rounded-md px-3 py-2 text-sm`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>

          {mainNavItems.map(({ label, href }) => (
            <li
              key={href}
              onClick={toggleMenu}
              className="flex items-center border-b px-4 text-2xl md:border-0 md:px-0 md:text-sm lg:text-base"
            >
              <Link
                href={href}
                className={`${linkClass(href)} w-full py-7 md:px-2 md:py-0 lg:px-3`}
              >
                {label}
              </Link>
            </li>
          ))}

          <li className="flex items-center border-b px-4 py-7 md:border-0 md:py-0 md:pl-2 lg:pl-4">
            <LanguageSwitcher onSelect={() => setIsVisible(false)} />
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
