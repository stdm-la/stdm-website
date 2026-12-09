'use client'

import { MoonIcon, SunIcon } from '@/utils/icons'
import { useEffect, useState } from 'react'

const ThemeMenu = () => {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme')
      const initialTheme = stored ?? 'dark'
      setTheme(initialTheme)
      document.documentElement.setAttribute('data-theme', initialTheme)
    }
  }, [])

  const toggleTheme = () => {
    if (typeof window !== 'undefined') {
      const nextTheme = theme === 'dark' ? 'light' : 'dark'
      setTheme(nextTheme)
      localStorage.setItem('theme', nextTheme)
      document.documentElement.setAttribute('data-theme', nextTheme)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="bg-secondary border-border text-primary-content hover:shadow-brand-glow pointer-events-auto flex size-11 items-center justify-center rounded-full border shadow-lg transition-all duration-200">
      {theme === 'dark' ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </button>
  )
}

export default ThemeMenu
