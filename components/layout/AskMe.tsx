'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { faqs, findAnswer, FALLBACK } from '@/lib/faq'
import { site } from '@/lib/site'
import s from './AskMe.module.css'

interface Message {
  id: number
  role: 'user' | 'bot'
  text: string
  full: string
  fallback?: boolean
}

function Spark() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" />
    </svg>
  )
}

export default function AskMe() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const nextId = useRef(0)

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  function ask(question: string) {
    const q = question.trim()
    if (!q || busy) return
    const match = findAnswer(q)
    const full = match ? match.answer : FALLBACK
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const userMsg: Message = { id: nextId.current++, role: 'user', text: q, full: q }
    const botId = nextId.current++
    setMessages((m) => [...m, userMsg, { id: botId, role: 'bot', text: reduce ? full : '', full, fallback: !match }])
    setInput('')
    if (reduce) return
    setBusy(true)
    let i = 0
    timer.current = setInterval(() => {
      i += 3
      setMessages((m) => m.map((msg) => (msg.id === botId ? { ...msg, text: full.slice(0, i) } : msg)))
      if (i >= full.length) {
        if (timer.current) clearInterval(timer.current)
        timer.current = null
        setBusy(false)
      }
    }, 16)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    ask(input)
  }

  const asked = new Set(messages.filter((m) => m.role === 'user').map((m) => m.text))
  const chips = faqs.filter((f) => f.starter && !asked.has(f.question)).slice(0, 4)

  return (
    <>
      {open && (
        <div className={s.panel} role="dialog" aria-label="Ask me anything">
          <div className={s.header}>
            <span className={s.title}>
              <Spark /> Ask me anything
            </span>
            <button type="button" className={s.close} onClick={() => setOpen(false)} aria-label="Close">
              ×
            </button>
          </div>

          <div className={s.list} ref={listRef} aria-live="polite">
            {messages.length === 0 && (
              <p className={s.intro}>
                Questions about Alex&apos;s work, stack or availability. Tap one or type your own.
              </p>
            )}
            {messages.map((m) => (
              <div key={m.id} className={m.role === 'user' ? s.user : s.bot}>
                {m.text}
                {m.role === 'bot' && m.fallback && m.text === m.full && (
                  <div className={s.botAction}>
                    <a className="pill" href={`mailto:${site.email}`}>email Alex ↗</a>
                  </div>
                )}
              </div>
            ))}
            {chips.length > 0 && !busy && (
              <div className={s.chips}>
                {chips.map((f) => (
                  <button key={f.id} type="button" className={s.chip} onClick={() => ask(f.question)}>
                    {f.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className={s.form} onSubmit={onSubmit}>
            <input
              ref={inputRef}
              className={s.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              aria-label="Your question"
              maxLength={200}
            />
            <button type="submit" className={s.send} disabled={!input.trim() || busy} aria-label="Send">
              ↑
            </button>
          </form>
        </div>
      )}

      <button type="button" className={s.launcher} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <Spark /> Ask me anything
      </button>
    </>
  )
}
