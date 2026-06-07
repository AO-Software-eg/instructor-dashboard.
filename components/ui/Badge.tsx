import React from 'react'

export function Badge({ children, variant = 'primary' }: React.PropsWithChildren<{ variant?: 'primary'|'muted' }>) {
  const cls = variant === 'primary' ? 'primary px-2 py-0.5 rounded text-xs' : 'muted text-xs'
  return <span className={cls}>{children}</span>
}
