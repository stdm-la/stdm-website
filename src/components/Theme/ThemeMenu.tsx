'use client'

import { useTranslation } from '@/hooks/useTranslation'
import { MoonIcon, SunIcon } from '@/utils/icons'
import { useEffect, useState } from 'react'

type ThemeName = 'light' | 'dark'

const THEME_STORAGE_KEY = 'theme'

function applyTheme(next: ThemeName) {
  document.documentElement.setAttribute('data-theme', next)
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', next)
}

const ThemeMenu = () => {
  const { t } = useTranslation()
  const [theme, setTheme] = useState<ThemeName>('dark')

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    const initialTheme: ThemeName = stored === 'light' ? 'light' : 'dark'
    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme: ThemeName = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    applyTheme(nextTheme)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
      className="bg-secondary border-border text-primary-content hover:shadow-brand-glow pointer-events-auto flex size-11 items-center justify-center rounded-full border shadow-lg transition-all duration-200"
    >
      <SunIcon className="theme-light:hidden size-5" />
      <MoonIcon className="theme-light:block hidden size-5" />
    </button>
  )
}

export default ThemeMenu
