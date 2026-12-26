import { useEffect, useState } from 'react'

const parse = (c) => {
  const m = /rgba?\(([^)]+)\)/.exec(c)
  if (!m) return null
  const v = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
  return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }
}

// first solid background under a point, skipping the nav itself
const colourUnder = (nav, x, y) => {
  for (const el of document.elementsFromPoint(x, y)) {
    if (nav.contains(el)) continue
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const c = parse(getComputedStyle(e).backgroundColor)
      if (c && c.a > 0.5) return c
    }
  }
  return parse(getComputedStyle(document.body).backgroundColor)
}

/**
 * The nav takes the colour of the section scrolling under it. Samples five points
 * just below the bar and returns { bg, light } where light means dark text is needed.
 */
export default function useNavTone(navRef, barRatio) {
  const [tone, setTone] = useState({ bg: 'rgb(20, 20, 20)', light: false })

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return undefined
    let raf = 0
    let last = ''

    const frame = () => {
      raf = 0
      const r = nav.getBoundingClientRect()
      const y = Math.min(window.innerHeight - 1, r.top + r.height * barRatio + 2)
      const seen = {}
      for (const f of [0.1, 0.3, 0.5, 0.7, 0.9]) {
        const c = colourUnder(nav, window.innerWidth * f, y)
        const k = `${c.r}, ${c.g}, ${c.b}`
        seen[k] = (seen[k] || 0) + 1
      }
      const key = Object.keys(seen).reduce((a, b) => (seen[b] > seen[a] ? b : a))
      if (key === last) return
      last = key
      const [r1, g1, b1] = key.split(', ').map(Number)
      setTone({ bg: `rgb(${key})`, light: 0.2126 * r1 + 0.7152 * g1 + 0.0722 * b1 > 150 })
    }

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    const timer = setInterval(kick, 400)
    kick()

    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      clearInterval(timer)
      cancelAnimationFrame(raf)
    }
  }, [navRef, barRatio])

  return tone
}
