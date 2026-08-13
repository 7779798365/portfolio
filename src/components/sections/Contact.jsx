import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { contact } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import { sendContactForm } from '../../lib/emailjs'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const initialForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'That email looks off — please double-check.'
  if (!form.message.trim() || form.message.trim().length < 10)
    errors.message = 'Tell us a bit more (at least 10 characters).'
  return errors
}

export default function Contact() {
  const reduced = useReducedMotion()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const [focused, setFocused] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length > 0) return

    setStatus('sending')
    setErrorMessage('')
    try {
      await sendContactForm(form)
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl bg-gradient-aurora opacity-15 blur-3xl"
      />
      <div className="divider-gradient mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={contact.heading}
          description={contact.sub}
          align="center"
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left: contact details */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl shadow-card">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-1/60 to-transparent"
              />
              <h3 className="font-display text-lg font-medium text-text">Direct lines</h3>
              <p className="mt-1 text-sm text-text-dim">Reach either of us directly.</p>

              <ul className="mt-5 space-y-4">
                {contact.emails.map((e) => (
                  <li key={e.address} className="group flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10 transition-transform group-hover:scale-110">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <a
                        href={`mailto:${e.address}`}
                        className="block break-all text-sm text-text transition hover:text-accent-1"
                      >
                        {e.address}
                      </a>
                      <div className="text-xs text-text-dim">{e.owner}</div>
                    </div>
                  </li>
                ))}
                {contact.phones.map((p) => (
                  <li key={p.number} className="group flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10 transition-transform group-hover:scale-110">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <a
                        href={`tel:${p.number.replace(/-/g, '')}`}
                        className="block text-sm text-text transition hover:text-accent-1"
                      >
                        {p.number}
                      </a>
                      <div className="text-xs text-text-dim">{p.owner}</div>
                    </div>
                  </li>
                ))}
                <li className="group flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-brand-soft text-accent-1 ring-1 ring-inset ring-white/10 transition-transform group-hover:scale-110">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm text-text">{contact.location}</div>
                    <div className="text-xs text-text-dim">Open to remote work</div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Trust row */}
            <div className="grid grid-cols-2 gap-3 text-xs text-text-dim">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <Clock className="h-4 w-4 text-accent-1" />
                <span>24–48h reply</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <ShieldCheck className="h-4 w-4 text-accent-1" />
                <span>NDA friendly</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={contact.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:-translate-y-0.5 hover:border-accent-1/50 hover:text-text"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={contact.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-dim transition hover:-translate-y-0.5 hover:border-accent-1/50 hover:text-text"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl shadow-card sm:p-8 lg:col-span-3"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-1/60 to-transparent"
            />
            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent-2" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                Send a message
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                value={form.name}
                onChange={onChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                focused={focused === 'name'}
                error={errors.name}
                placeholder="Jane Doe"
                autoComplete="name"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                focused={focused === 'email'}
                error={errors.email}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>
            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-text-dim"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={onChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                rows={5}
                placeholder="Tell us about your project, role, or idea…"
                className={[
                  'w-full resize-none rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-text placeholder:text-text-dim/60 transition focus:outline-none focus:ring-2 focus:ring-accent-1/60',
                  errors.message
                    ? 'border-red-500/40'
                    : focused === 'message'
                      ? 'border-accent-1/50'
                      : 'border-white/10',
                ].join(' ')}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-text-dim">
                We'll reply within 24–48 hours.
              </p>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white shadow-glow transition hover:shadow-glow-strong hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                Thanks — your message is on its way. We'll be in touch soon.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {errorMessage}
              </motion.div>
            )}
          </motion.form>
        </div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 text-center font-display text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl"
        >
          <span className="text-gradient-animated">{contact.closingLine}</span>
        </motion.p>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onFocus,
  onBlur,
  focused,
  error,
  ...rest
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-text-dim"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={[
          'w-full rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-text placeholder:text-text-dim/60 transition focus:outline-none focus:ring-2 focus:ring-accent-1/60',
          error
            ? 'border-red-500/40'
            : focused
              ? 'border-accent-1/50'
              : 'border-white/10',
        ].join(' ')}
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
