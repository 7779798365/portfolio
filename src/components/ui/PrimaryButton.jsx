import { forwardRef } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-1 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const PrimaryButton = forwardRef(function PrimaryButton(
  { children, onClick, href, className = '', type = 'button', ...rest },
  ref
) {
  const cls = [
    base,
    'bg-gradient-brand text-white shadow-glow hover:shadow-glow-strong hover:brightness-110 active:scale-[0.98]',
    className,
  ].join(' ')

  if (href) {
    return (
      <a ref={ref} href={href} onClick={onClick} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button ref={ref} type={type} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  )
})

export default PrimaryButton
