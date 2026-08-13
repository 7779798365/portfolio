import { forwardRef } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-1 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const GhostButton = forwardRef(function GhostButton(
  { children, onClick, href, className = '', type = 'button', disabled, ...rest },
  ref
) {
  const cls = [
    base,
    'border border-white/15 bg-white/[0.02] text-text hover:border-white/30 hover:bg-white/[0.05] active:scale-[0.98]',
    disabled && 'pointer-events-none opacity-50',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href && !disabled) {
    return (
      <a ref={ref} href={href} onClick={onClick} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button ref={ref} type={type} onClick={onClick} disabled={disabled} className={cls} {...rest}>
      {children}
    </button>
  )
})

export default GhostButton
