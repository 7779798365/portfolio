import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Floating WhatsApp chat launcher.
 * - No API key required.
 * - On "send", opens wa.me/<phone>?text=... in a new tab.
 * - Pre-canned quick replies + free-text input.
 *
 * Props:
 *  - phone: E.164-ish number, e.g. "923332172037" (no "+")
 *  - owner: Display name of the person being contacted (Moosa / Shayan)
 *  - defaultMessage: Initial chat bubble text
 */
export default function WhatsAppChat({
  phone = '923332172037',
  owner = 'Moosa',
  defaultMessage = "Hi! I'm interested in working with you. Could you share more details?",
}) {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(true)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: `Hey 👋 — this is the Dev Stack WhatsApp line (${owner}). Pick a quick prompt or type your own and I'll jump the conversation to WhatsApp.`,
    },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (open) setUnread(false)
  }, [open])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const quickReplies = [
    'Hire you for a project',
    'Discuss a backend role',
    'Quick intro call',
    'See your GitHub',
  ]

  const send = (raw) => {
    const message = (raw ?? text).trim() || defaultMessage
    if (raw) {
      setMessages((m) => [
        ...m,
        { from: 'me', text: raw },
        {
          from: 'bot',
          text: 'Great — opening WhatsApp now so we can continue there. One moment…',
        },
      ])
    } else {
      setMessages((m) => [
        ...m,
        { from: 'me', text: message },
        {
          from: 'bot',
          text: 'Great — opening WhatsApp now so we can continue there. One moment…',
        },
      ])
    }
    setText('')
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    send()
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mb-3 w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-glow backdrop-blur-xl"
            role="dialog"
            aria-label="WhatsApp chat"
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-white/5 bg-gradient-brand-soft p-4">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-1/60 to-transparent" />
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white">
                <svg
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden
                >
                  <path d="M19.11 17.21c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.26-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.26-.02-.4.11-.53.11-.11.26-.29.39-.43.13-.14.18-.24.27-.4.09-.16.04-.3-.02-.43-.07-.13-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.47.07-.71.33-.25.26-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.07.64.28 1.14.44 1.53.56.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.82-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zM16.03 5.33C10.13 5.33 5.33 10.12 5.33 16.02c0 1.85.48 3.65 1.4 5.23l-.93 3.4 3.49-.92a10.66 10.66 0 0 0 5.74 1.66c5.9 0 10.7-4.79 10.7-10.69S21.93 5.33 16.03 5.33zm0 19.5a8.83 8.83 0 0 1-4.5-1.23l-.32-.19-2.07.55.55-2.02-.21-.33a8.81 8.81 0 1 1 16.5-4.59 8.83 8.83 0 0 1-9.95 7.81z" />
                </svg>
                <span className="absolute -bottom-0.5 -right-0.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-background">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-display text-sm font-medium text-text">
                  Dev Stack · WhatsApp
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-text-dim">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Usually replies in a few hours
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:border-white/30 hover:text-text"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="noise max-h-72 min-h-44 space-y-2 overflow-y-auto p-3"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            >
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={
                    m.from === 'me'
                      ? 'ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-gradient-brand px-3 py-2 text-sm text-white shadow-glow'
                      : 'mr-auto max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-text'
                  }
                >
                  {m.text}
                </motion.div>
              ))}

              {/* Quick replies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] text-text-dim transition hover:border-accent-1/50 hover:bg-white/[0.05] hover:text-text"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Composer */}
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-white/5 bg-background/60 p-2"
            >
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text placeholder:text-text-dim/60 focus:border-accent-1/50 focus:outline-none focus:ring-2 focus:ring-accent-1/40"
              />
              <button
                type="submit"
                aria-label="Send on WhatsApp"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-glow transition hover:brightness-110 active:scale-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="border-t border-white/5 bg-background/40 px-3 py-1.5 text-center text-[10px] text-text-muted">
              Powered by WhatsApp · no signup required
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={open}
        whileHover={reduced ? undefined : { scale: 1.06 }}
        whileTap={reduced ? undefined : { scale: 0.94 }}
        className="relative ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-brand text-white shadow-glow-strong transition-shadow duration-300 sm:h-16 sm:w-16"
      >
        {/* Pulse rings */}
        {!open && (
          <>
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-accent-1/40 animate-pulse-ring"
            />
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-accent-2/30 animate-pulse-ring"
              style={{ animationDelay: '1s' }}
            />
          </>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={reduced ? false : { rotate: -90, opacity: 0 }}
              animate={reduced ? undefined : { rotate: 0, opacity: 1 }}
              exit={reduced ? undefined : { rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={reduced ? false : { rotate: 90, opacity: 0 }}
              animate={reduced ? undefined : { rotate: 0, opacity: 1 }}
              exit={reduced ? undefined : { rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>

        {unread && !open && (
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white ring-2 ring-background"
          >
            1
          </span>
        )}
      </motion.button>
    </div>
  )
}
