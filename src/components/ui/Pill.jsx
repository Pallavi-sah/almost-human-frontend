const variants = {
  light: 'bg-white text-charcoal hover:bg-line',
  dark: 'bg-ink text-white hover:bg-slate',
}

/** Rounded call-to-action button used in the hero (large) and nav (compact). */
export default function Pill({ variant = 'light', size = 'lg', href, icon, lead, children, className = '', ...rest }) {
  const sizing =
    size === 'lg'
      ? 'h-[4em] px-[1.5em] text-[1em] [--pill-gap:0.25em]'
      : 'h-[3.4286em] pl-[1.1429em] pr-[0.8571em] text-[0.875em] [--pill-gap:0.5714em]'

  return (
    <a
      href={href}
      className={`roll flex items-center justify-center gap-[var(--pill-gap,0.5em)] whitespace-nowrap rounded-full font-medium leading-6 transition-colors duration-200 ${sizing} ${variants[variant]} ${className}`}
      {...rest}
    >
      {lead}
      <span className="roll-t t">{children}</span>
      {icon && <img src={icon} alt="" width="16" height="16" className={`${size === 'lg' ? 'size-[1em]' : 'size-[1.1429em]'} transition-transform duration-500 ease-roll`} />}
    </a>
  )
}
