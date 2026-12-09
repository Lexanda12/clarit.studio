'use client'

import { useState } from 'react'
import { site } from '@/lib/site'

export default function CopyEmail() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <button
      onClick={copy}
      aria-live="polite"
      style={{
        width: '100%',
        textAlign: 'left',
        background: 'transparent',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        padding: '7px 10px',
        fontSize: '12px',
        fontFamily: 'inherit',
        color: 'var(--text-secondary)',
        cursor: 'pointer',
      }}
    >
      {copied ? 'Copied' : 'Copy email'}
    </button>
  )
}
