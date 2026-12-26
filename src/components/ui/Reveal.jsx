import { useEffect, useRef, useState } from 'react'

const hidden = {
  up: 'opacity-0 translate-y-14',
  fade: 'opacity-0',
}

/** Scroll-reveal wrapper: slides up and fades in (or just fades) once it enters the viewport. */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setShown(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const motion =
    variant === 'fade'
      ? 'transition-opacity duration-[1200ms] ease-out'
      : 'transition-[opacity,transform] duration-[1200ms] ease-out-soft'

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`${motion} motion-reduce:transition-none ${shown ? 'opacity-100 translate-y-0' : hidden[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
