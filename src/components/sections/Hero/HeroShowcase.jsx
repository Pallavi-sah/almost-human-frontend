import { useEffect, useRef } from 'react'
import { heroCards } from '../../../data/hero'

// design values for a 1440 px wide page; `u` scales them to the current layout
const CARD_H = 120
const CARD_H_M = 174
const GAP = 16
const PERSP = 1800
const TILT = 6
const SPEED = 3.4 // degrees a second
const AR = 4 / 3
const ENTER = 1.6
const STAG = 0.06
const CURL = 2.4
const PAUSE = 0.15
const SPIN_IN = -60
const START_DELAY = 500

const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const sm = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const eo = (t) => 1 - Math.pow(1 - t, 3)
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180

/**
 * Case-study cards on a slowly turning 3D cylinder. The cards glide in as a flat line,
 * the line curls into the drum while it spins in, then it turns slowly and leans towards the pointer.
 */
export default function HeroShowcase({ heroRef, mobile }) {
  const stageRef = useRef(null)
  const beltRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const stage = stageRef.current
    const belt = beltRef.current
    if (!hero || !stage || !belt) return undefined

    const cards = [...belt.children]
    const N = cards.length
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let u = 1
    let R = 1490
    let base = []
    const rank = []
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let spin = 0
    let t0 = null
    let last = 0
    let raf = 0
    let visible = true
    let timer = 0

    const T_CURL = ENTER + (N - 1) * STAG * 0.5 + PAUSE

    const fit = () => {
      // desktop: 1em of the hero is 16 design px scaled, so derive the scale from its font size
      u = mobile ? Math.min(1, (stage.clientWidth || 375) / 1440 * 2.1) : parseFloat(getComputedStyle(hero).fontSize) / 16
      const ch = (mobile ? CARD_H_M : CARD_H) * u
      const w = ch * AR
      const gap = GAP * u
      const L = N * (w + gap)
      R = L / (2 * Math.PI)
      base = cards.map((_, i) => (((i * (w + gap)) / R) * 180) / Math.PI)
      const ord = cards.map((_, i) => i).sort((a, b) => wrap(base[b]) - wrap(base[a]))
      ord.forEach((ci, i) => {
        rank[ci] = i
      })
      stage.style.perspective = `${(PERSP * u).toFixed(0)}px`
      cards.forEach((c) => {
        c.style.width = `${w.toFixed(1)}px`
        c.style.height = `${ch.toFixed(1)}px`
      })
    }

    // s = place along the belt in px, w = curvature 0..1 (flat line to cylinder)
    const place = (c, s, w, extraX, alpha) => {
      const k = Math.max(w, 1e-4) / R
      const phi = s * k
      const cs = Math.cos(phi)
      const sn = Math.sin(phi)
      const x = sn / k + extraX
      const z = -(1 - cs) / k
      const deg = (phi * 180) / Math.PI
      const far = (1 - cs) / 2
      const flip = cs < 0 ? 180 : 0 // far cards face the viewer from the inside
      const b = sm(0.3, 0.95, far) * Math.min(1, w * 1.4)
      c.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${(deg + flip).toFixed(2)}deg) translate(-50%, -50%)`
      const back = 0.05 + 0.25 * Math.pow(clamp(Math.abs(x) / (R * 0.9), 0, 1), 1.3)
      c.style.opacity = (alpha * lerp(1, back, b)).toFixed(3)
    }

    const pose = (t) => {
      const w = eio(clamp((t - T_CURL) / CURL, 0, 1))
      belt.style.transform = `translate3d(0, ${(mouse.y * 8 * u).toFixed(1)}px, 0) rotateX(${(-(TILT + mouse.y * 3) * w).toFixed(2)}deg)`
      const half = Math.PI * R
      for (let i = 0; i < N; i++) {
        const lineT = clamp((t - rank[i] * STAG * 0.5) / ENTER, 0, 1)
        const a = base[i] + spin + mouse.x * 7 + SPIN_IN * (1 - w)
        const s = clamp((wrap(a) * Math.PI * R) / 180, -half, half)
        place(cards[i], s, w, (1 - eo(lineT)) * 1900 * u, clamp(lineT * 2.4, 0, 1))
      }
    }

    const frame = (now) => {
      raf = 0
      if (!visible || document.hidden) return
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const k = 1 - Math.exp(-dt * 3.2)
      mouse.x += (mouse.tx - mouse.x) * k
      mouse.y += (mouse.ty - mouse.y) * k
      const t = t0 == null ? 0 : (now - t0) / 1000
      if (t0 != null && t >= T_CURL + CURL) spin += dt * SPEED
      pose(t)
      raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    const onResize = () => {
      fit()
      if (reduced) pose(1e3)
    }
    const onMove = (e) => {
      const b = hero.getBoundingClientRect()
      mouse.tx = clamp(((e.clientX - b.left) / b.width - 0.5) * 2, -1, 1)
      mouse.ty = clamp(((e.clientY - b.top) / b.height - 0.5) * 2, -1, 1)
    }
    const onLeave = () => {
      mouse.tx = 0
      mouse.ty = 0
    }

    fit()
    window.addEventListener('resize', onResize)
    if (reduced) {
      pose(1e3)
      return () => window.removeEventListener('resize', onResize)
    }

    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', kick)
    const io = new IntersectionObserver((en) => {
      visible = en[0].isIntersecting
      if (visible) kick()
    })
    io.observe(hero)

    pose(0)
    timer = setTimeout(() => {
      t0 = performance.now()
      kick()
    }, START_DELAY)
    kick()

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', kick)
    }
  }, [heroRef, mobile])

  const mask = mobile
    ? 'linear-gradient(180deg, transparent, #000 22%)'
    : 'linear-gradient(180deg, transparent, #000 22%), linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)'

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="pointer-events-none relative z-[1] order-2 -mx-5 mt-3 h-[230px] overflow-hidden desk:absolute desk:inset-x-[5em] desk:top-[10.875em] desk:m-0 desk:h-[28.75em]"
      style={{ WebkitMaskImage: mask, maskImage: mask, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }}
    >
      <div ref={beltRef} className="absolute left-1/2 top-1/2 size-0 [transform-style:preserve-3d]">
        {heroCards.map((src) => (
          <figure
            key={src}
            className="absolute left-0 top-0 m-0 overflow-hidden rounded-lg bg-white opacity-0 shadow-[0_0_0_1px_rgba(33,33,33,.06),0_10px_30px_rgba(33,33,33,.1)] will-change-[transform,opacity] [transform-origin:0_0] [transform:translate3d(0,0,-4000px)]"
          >
            <img src={src} alt="" width="648" height="486" decoding="async" className="block size-full object-fill" />
          </figure>
        ))}
      </div>
    </div>
  )
}
