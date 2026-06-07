import React from 'react'

export function Card({ children, className = '' }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`card rounded-md p-4 ${className}`}>{children}</div>
  )
}
