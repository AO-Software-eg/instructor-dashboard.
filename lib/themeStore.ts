import {create} from 'zustand'

type Theme = 'light' | 'dark' | 'system'

type State = {
  theme: Theme
  setTheme: (t: Theme) => void
  toggle: () => void
  sidebarOpen: boolean
  toggleSidebar: () => void
}

const getInitial = (): Theme => {
  try {
    const saved = localStorage.getItem('theme') as Theme | null
    if (saved) return saved
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const useThemeStore = create<State>((set) => ({
  theme: 'system',
  sidebarOpen: true,
  setTheme: (t) => {
    set({ theme: t })
    try {
      localStorage.setItem('theme', t)
    } catch {}
    const html = document.documentElement
    if (t === 'dark') html.classList.add('dark')
    else if (t === 'light') html.classList.remove('dark')
    else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      if (prefersDark) html.classList.add('dark')
      else html.classList.remove('dark')
    }
  },
  toggle: () => set((s) => {
    const next = s.theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('theme', next) } catch {}
    const html = document.documentElement
    if (next === 'dark') html.classList.add('dark')
    else html.classList.remove('dark')
    return { theme: next }
  }),
  toggleSidebar: () => set((s) => {
    const next = !s.sidebarOpen
    try { localStorage.setItem('sidebarOpen', String(next)) } catch {}
    return { sidebarOpen: next }
  }),
}))
