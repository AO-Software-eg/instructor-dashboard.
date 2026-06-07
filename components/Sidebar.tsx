"use client"
import React from 'react'
import {
  Home,
  BookOpen,
  PlusCircle,
  Inbox,
  Users,
  Wallet,
  Bell,
  BarChart2,
  Settings,
  X,
  Menu,
} from 'lucide-react'
import { useThemeStore } from '../lib/themeStore'

const items = [
  { label: 'الرئيسية', icon: Home },
  { label: 'الدورات', icon: BookOpen },
  { label: 'إضافة دورة', icon: PlusCircle },
  { label: 'طلبات المراجعة', icon: Inbox },
  { label: 'الطلاب', icon: Users },
  { label: 'المحافظ', icon: Wallet },
  { label: 'الإشعارات', icon: Bell },
  { label: 'التحليلات', icon: BarChart2 },
  { label: 'الإعدادات', icon: Settings },
]

export default function Sidebar() {
  const sidebarOpen = useThemeStore((s) => s.sidebarOpen)
  const toggleSidebar = useThemeStore((s) => s.toggleSidebar)

  return (
    <>
      {/* ── Mobile overlay backdrop ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 xl:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={[
          // Base
          'fixed top-0 right-0 h-screen z-50 flex flex-col overflow-hidden',
          'border-l transition-all duration-300',
          // Mobile: full-width drawer, slides in/out via transform
          'w-64',
          sidebarOpen ? 'translate-x-0' : 'translate-x-full',
          // Desktop (xl+): always in-flow, never slides — width collapses instead
          'xl:relative xl:translate-x-0',
          sidebarOpen ? 'xl:w-64' : 'xl:w-16',
        ].join(' ')}
        style={{ borderColor: 'rgb(var(--border))' }}
      >
        {/* ── Header ── */}
        <div
          className="flex items-center justify-between p-4 border-b min-h-[64px]"
          style={{ borderColor: 'rgb(var(--border))' }}
        >
          {/* Brand — fades + collapses when sidebar is closed on xl */}
          <div
            className={[
              'overflow-hidden whitespace-nowrap transition-all duration-300',
              sidebarOpen
                ? 'max-w-[160px] opacity-100'
                : 'xl:max-w-0 xl:opacity-0 max-w-[160px] opacity-100',
            ].join(' ')}
          >
            <p className="text-sm font-semibold">لوحة التحكم</p>
            <p
              className="text-xs"
              style={{ color: 'rgb(var(--muted-foreground, 100 116 139))' }}
            >
              واجهة المعلم
            </p>
          </div>

          {/* Toggle button:
              - Mobile open  → shows X  (closes the drawer)
              - Desktop      → shows Menu icon (toggles icon-only mode)
              Both call the same toggleSidebar action. */}
          <button
            onClick={toggleSidebar}
            className="flex-shrink-0 p-1.5 rounded-md hover:bg-secondary transition-colors"
            aria-label="تبديل القائمة"
          >
            {/* X visible only on mobile when drawer is open */}
            <X className="w-5 h-5 xl:hidden" />
            {/* Hamburger/Menu visible only on desktop */}
            <Menu className="w-5 h-5 hidden xl:block" />
          </button>
        </div>

        {/* ── Navigation ── */}
        <nav className="flex flex-col gap-1 p-2 flex-1 overflow-y-auto overflow-x-hidden">
          {items.map((it) => {
            const Icon = it.icon
            return (
              <a
                key={it.label}
                href="#"
                className="flex items-center gap-3 p-2 rounded-md hover:bg-secondary transition-colors"
                style={{ color: 'rgb(var(--foreground))' }}
              >
                {/* Icon always visible */}
                <Icon className="w-5 h-5 flex-shrink-0" />

                {/* Label: always visible on mobile, collapses on xl when closed */}
                <span
                  className={[
                    'text-sm whitespace-nowrap overflow-hidden transition-all duration-300',
                    sidebarOpen
                      ? 'max-w-[160px] opacity-100'
                      : 'xl:max-w-0 xl:opacity-0 max-w-[160px] opacity-100',
                  ].join(' ')}
                >
                  {it.label}
                </span>
              </a>
            )
          })}
        </nav>
      </aside>
    </>
  )
}