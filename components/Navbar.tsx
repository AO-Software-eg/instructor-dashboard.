"use client"
import React from 'react'
import { Search, Menu } from 'lucide-react'
import { useThemeStore } from '../lib/themeStore'

export default function Navbar() {
  const toggle = useThemeStore((s) => s.toggle)
  const toggleSidebar = useThemeStore((s) => s.toggleSidebar)

  return (
    <header className="w-full flex items-center justify-between gap-4 px-4 py-3 border-b" style={{borderColor: 'rgb(var(--border))'}}>
      <div className="flex items-center gap-3">
        <button aria-label="toggle sidebar" onClick={() => toggleSidebar()} className="p-2 rounded-md border xl:hidden" style={{borderColor: 'rgb(var(--border))'}}>
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <input aria-label="بحث" placeholder="ابحث عن دورة أو طالب" className="pl-10 pr-4 py-2 rounded-md border" style={{borderColor: 'rgb(var(--border))', backgroundColor: 'rgb(var(--card))'}} />
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button aria-label="toggle theme" onClick={() => toggle()} className="p-2 rounded-md border" style={{borderColor: 'rgb(var(--border))'}}>
          تبديل الوضع
        </button>

        <button aria-label="notifications" className="p-2 rounded-md border" style={{borderColor: 'rgb(var(--border))'}}>
          جرس
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">ص</div>
          <div className="text-sm hidden sm:block">
            <div className="font-medium">أحمد محمود</div>
            <div className="text-xs muted">مدرس</div>
          </div>
        </div>
      </div>
    </header>
  )
}
