const variants = {
  light: 'bg-white text-charcoal hover:bg-line',
  dark: 'bg-ink text-white hover:bg-slate',
  outline: 'border border-line bg-ink text-white hover:bg-white hover:text-charcoal [&:hover_img]:invert',
  ghost: 'border border-line bg-white text-charcoal hover:border-ink',
}

// `nav` and `hero` are sized in em so they scale with the desktop layout; the rest use fixed sizes
const sizes = {
  nav: 'h-[3.4286em] pl-[1.1429em] pr-[0.8571em] text-[0.875em] [--btn-gap:0.5714em]',
  hero: 'h-[4em] px-[1.5em] text-[1em] [--btn-gap:0.25em]',
  sm: 'h-12 px-6 text-sm',
  md: 'h-12 px-4 text-base',
  lg: 'h-14 px-6 text-base',
  xl: 'h-16 px-6 text-lg',
}

/**
 * The site's rounded button: label rolls up on hover, optional leading element and trailing arrow icon.
 * Renders a link by default; pass `as="button"` for a button.
 */
export default function Button({
  as: Tag = 'a',
  variant = 'dark',
  size = 'md',
  icon,
  lead,
  className = '',
  children,
  ...rest
}) {
  const iconSize = size === 'nav' ? 'size-[1.1429em]' : size === 'hero' ? 'size-[1em]' : 'size-4'
  return (
    <Tag
      className={`roll group inline-flex items-center justify-center gap-[var(--btn-gap,0.5rem)] whitespace-nowrap rounded-full font-medium leading-6 transition-colors duration-200 ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {lead}
      <span className="roll-t t">{children}</span>
      {icon && (
        <img
          src={icon}
          alt=""
          width="16"
          height="16"
          className={`${iconSize} transition-transform duration-500 ease-roll group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
        />
      )}
    </Tag>
  )
}
