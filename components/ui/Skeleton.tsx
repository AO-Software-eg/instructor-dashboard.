import React from 'react'

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-secondary rounded ${className}`}
      style={{
        backgroundColor: 'rgb(var(--secondary))',
      }}
    />
  )
}
