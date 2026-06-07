"use client"
import React, { useEffect } from 'react'
import { useThemeStore } from '../lib/themeStore'

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const setTheme = useThemeStore((s) => s.setTheme)

  useEffect(() => {
    // hydrate theme from localStorage or system preference
    try {
      const saved = localStorage.getItem('theme')
      if (saved) setTheme(saved as any)
      else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(prefersDark ? 'dark' : 'light')
      }
    } catch {
      setTheme('light')
    }

    // hydrate sidebar state from localStorage
    try {
      const sidebarSaved = localStorage.getItem('sidebarOpen')
      if (sidebarSaved === 'false') {
        useThemeStore.setState({ sidebarOpen: false })
      }
    } catch {}
  }, [setTheme])

  return <>{children}</>
}
