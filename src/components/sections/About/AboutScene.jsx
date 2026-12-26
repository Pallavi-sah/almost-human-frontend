import { useEffect, useRef } from 'react'
import { cities, team } from '../../../data/about'

const W = 1168
const H = 1099
const CX = 584
const CY = 570
const R = 529
const RAD = Math.PI / 180
const MER = 16
const PARS = [-65.2, -50.6, -34.1, -18.8, 0, 18.8, 34.1, 50.6, 65.2].map((d) => d * RAD)
const SPIN = 8 // degrees a second
// [centre longitude, tip in degrees], eased between the stops
const TIPS = [[-180, 60], [-150, 34], [-125, 28], [-100, 22], [-70, 12], [-30, 4], [15, 0], [33, 24], [55, 18], [70, 8], [104, 18], [115, 32], [130, 22], [139.6, 14], [155, 35], [175, 62], [180, 60]]
const RW = 2000

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const sm = (p) => {
  const c = clamp01(p)
  return c * c * (3 - 2 * c)
}
const tipAt = (lon) => {
  const l = ((((lon + 180) % 360) + 360) % 360) - 180
  let i = 0
  while (i < TIPS.length - 2 && l > TIPS[i + 1][0]) i++
  const a = TIPS[i]
  const b = TIPS[i + 1]
  const u = clamp01((l - a[0]) / (b[0] - a[0]))
  return a[1] + (b[1] - a[1]) * (u * u * (3 - 2 * u))
}
const view = (t) => {
  const lc = (15 - SPIN * t) * RAD
  return [lc, tipAt(lc / RAD) * RAD]
}
const pr = (x, y, z, c, s) => [CX + R * x, CY - R * (y * c + z * s), z * c - y * s]

/** The team, and a globe that turns with the cities as badges; scrolling zooms the globe until the page turns dark. */
export default function AboutScene() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const topRef = useRef(null)
  const gzRef = useRef(null)
  const darkRef = useRef(null)
  const globeRef = useRef(null)
  const cvRef = useRef(null)
  const badgeRefs = useRef([])

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    const world = worldRef.current
    const top = topRef.current
    const gz = gzRef.current
    const dark = darkRef.current
    const globe = globeRef.current
    const cv = cvRef.current
    const ctx = cv.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const VH = 916 - 451

    const places = cities.map(([, lat, lon], i) => {
      const el = badgeRefs.current[i]
      return { el, lat: lat * RAD, lon: lon * RAD, w: el.offsetWidth, h: el.offsetHeight, on: false }
    })
    let abtZ = 0
    let lastT = -1

    const drawLines = (lc, c, s, k) => {
      ctx.setTransform(k, 0, 0, k, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.lineWidth = 1
      ctx.strokeStyle = '#D9D9D9'
      ctx.beginPath()
      ctx.arc(CX, CY, R - 0.5, 0, 7)
      ctx.fillStyle = '#fff'
      ctx.fill()
      ctx.stroke()
      const ring = (f) => {
        ctx.beginPath()
        for (let i = 0; i <= 120; i++) {
          const t = (i / 120) * 2 * Math.PI
          const p = pr(...f(t), c, s)
          if (i) ctx.lineTo(p[0], p[1])
          else ctx.moveTo(p[0], p[1])
        }
        ctx.stroke()
      }
      for (let i = 0; i < MER; i++) {
        const l = (i * Math.PI) / MER - lc
        const sl = Math.sin(l)
        const cl = Math.cos(l)
        ring((t) => [Math.cos(t) * sl, Math.sin(t), Math.cos(t) * cl])
      }
      PARS.forEach((f) => ring((t) => [Math.cos(f) * Math.sin(t), Math.sin(f), Math.cos(f) * Math.cos(t)]))
    }

    const place = (lc, c, s, t) => {
      const pts = places.map((q) => {
        const cl = Math.cos(q.lat)
        const p = pr(cl * Math.sin(q.lon - lc), Math.sin(q.lat), cl * Math.cos(q.lon - lc), c, s)
        return { q, x: p[0], y: p[1], z: p[2], bx: p[0], by: p[1] }
      })
      const inView = (p) => p.x - p.q.w / 2 >= 4 && p.x + p.q.w / 2 <= W - 4 && p.y - p.q.h / 2 >= 4 && p.y + p.q.h / 2 <= VH - 4
      pts.forEach((p) => {
        p.q.on = p.q.on ? p.z > 0.06 && inView(p) : p.z > 0.22 && inView(p)
      })
      if (abtZ > 0.02) pts.forEach((p) => { p.q.on = false })
      let act = pts.filter((p) => p.q.on)
      const GAP = 5
      const MAXD = 90
      for (let it = 0; it < 60; it++) {
        let moved = false
        for (let i = 0; i < act.length; i++) {
          for (let k = i + 1; k < act.length; k++) {
            const a = act[i]
            const b = act[k]
            const dx = b.bx - a.bx
            const dy = b.by - a.by
            const ox = (a.q.w + b.q.w) / 2 + GAP - Math.abs(dx)
            const oy = (a.q.h + b.q.h) / 2 + GAP - Math.abs(dy)
            if (ox > 0 && oy > 0) {
              moved = true
              if (oy <= ox) {
                const d = ((dy === 0 ? 1 : Math.sign(dy)) * oy) / 2
                a.by -= d
                b.by += d
              } else {
                const d = ((dx === 0 ? 1 : Math.sign(dx)) * ox) / 2
                a.bx -= d
                b.bx += d
              }
            }
          }
        }
        act.forEach((p) => {
          const ddx = p.bx - p.x
          const ddy = p.by - p.y
          const dd = Math.hypot(ddx, ddy)
          if (dd > MAXD) {
            p.bx = p.x + (ddx / dd) * MAXD
            p.by = p.y + (ddy / dd) * MAXD
          }
          p.bx = Math.min(W - 4 - p.q.w / 2, Math.max(4 + p.q.w / 2, p.bx))
          p.by = Math.min(VH - 4 - p.q.h / 2, Math.max(4 + p.q.h / 2, p.by))
        })
        if (!moved) break
      }
      for (let i = 0; i < act.length; i++) {
        for (let k = i + 1; k < act.length; k++) {
          const a = act[i]
          const b = act[k]
          if (a.q.on && b.q.on && Math.abs(b.bx - a.bx) < (a.q.w + b.q.w) / 2 && Math.abs(b.by - a.by) < (a.q.h + b.q.h) / 2) (a.z < b.z ? a : b).q.on = false
        }
      }
      act = act.filter((p) => p.q.on)
      const dt = lastT < 0 ? 1 : Math.min(0.1, Math.max(0, t - lastT))
      lastT = t
      const k = 1 - Math.exp(-dt * 2.4)
      ctx.strokeStyle = '#141414'
      ctx.fillStyle = '#141414'
      ctx.lineWidth = 1
      pts.forEach((p) => {
        const q = p.q
        if (q.a === undefined) q.a = q.on ? 1 : 0
        else q.a += ((q.on ? 1 : 0) - q.a) * k
        if (q.on) {
          q.ox = p.bx - p.x
          q.oy = p.by - p.y
        } else {
          p.bx = p.x + (q.ox || 0)
          p.by = p.y + (q.oy || 0)
        }
        const a = q.a < 0.01 ? 0 : q.a
        const e = a * a * (3 - 2 * a)
        if (a > 0.02 && Math.hypot(p.bx - p.x, p.by - p.y) > 12) {
          ctx.globalAlpha = e
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.bx, p.by)
          ctx.stroke()
          ctx.beginPath()
          ctx.arc(p.x, p.y, 2.5, 0, 7)
          ctx.fill()
          ctx.globalAlpha = 1
        }
        q.el.style.transform = `translate(${(p.bx - q.w / 2).toFixed(1)}px, ${(p.by - q.h / 2).toFixed(1)}px)`
        q.el.style.opacity = e.toFixed(3)
        q.el.style.translate = `0 ${((1 - e) * -9).toFixed(1)}px`
      })
    }

    const frame = (t, u) => {
      const [lc, tau] = view(t)
      const c = Math.cos(tau)
      const s = Math.sin(tau)
      const k = Math.min(2.2, u * Math.min(2, window.devicePixelRatio || 1))
      const pw = Math.round(W * k)
      const ph = Math.round(H * k)
      if (cv.width !== pw || cv.height !== ph) {
        cv.width = pw
        cv.height = ph
      }
      drawLines(lc, c, s, k)
      place(lc, c, s, t)
    }

    const scale = () => parseFloat(getComputedStyle(document.querySelector('#root > div')).fontSize) / 16
    let run = false
    let acc = 0
    let last = 0
    let raf = 0
    const loop = (now) => {
      raf = 0
      if (!run) return
      acc += (now - last) / 1000
      last = now
      frame(acc, scale())
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(
      (es) => {
        run = es[0].isIntersecting
        if (run && !raf) {
          last = performance.now()
          raf = requestAnimationFrame(loop)
        }
      },
      { threshold: 0.01 },
    )
    io.observe(globe)
    frame(0, scale())

    // scroll: heading lifts away, globe zooms in, white turns dark
    let tg = 0
    let cu = -1
    let rf = 0
    let lastF = 0
    const loop2 = () => {
      rf = 0
      const u = scale()
      world.style.transform = `translate3d(0, 0, 0) scale(${u.toFixed(4)})`
      const sr = sec.getBoundingClientRect()
      const tr = stage.getBoundingClientRect()
      const hold = 1.5 * (tr.height / u)
      tg = clamp01(((tr.top - sr.top) / u - hold) / RW)
      const now = performance.now()
      const gap = lastF ? (now - lastF) / 1000 : 0
      const dt = gap > 0 && gap < 0.1 ? gap : 1 / 60
      lastF = now
      cu = cu < 0 ? tg : cu + (tg - cu) * (1 - Math.exp(-dt * 9))
      if (Math.abs(tg - cu) < 0.0005) cu = tg
      const z = sm((cu - 0.04) / 0.52)
      abtZ = z
      top.style.opacity = (1 - sm(cu / 0.2)).toFixed(4)
      top.style.transform = `translateY(${(sm(cu / 0.2) * -90).toFixed(1)}px)`
      top.style.visibility = cu > 0.22 ? 'hidden' : ''
      gz.style.transform = `scale(${(1 + 2.8 * z).toFixed(4)})`
      dark.style.opacity = sm((cu - 0.5) / 0.2).toFixed(4)
      if (cu !== tg) rf = requestAnimationFrame(loop2)
    }
    const kick2 = () => {
      if (!rf) rf = requestAnimationFrame(loop2)
    }
    window.addEventListener('scroll', kick2, { passive: true })
    window.addEventListener('resize', kick2)
    kick2()
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(rf)
      io.disconnect()
      window.removeEventListener('scroll', kick2)
      window.removeEventListener('resize', kick2)
    }
  }, [])

  return (
    <section
      ref={secRef}
      id="about"
      className="relative z-[5] h-[calc(57.25em_+_87.5em_+_max(46em,100vh-3.5em)_*_2.5)] bg-white text-charcoal shadow-[0_-40px_100px_rgba(0,0,0,.14)] desk:-mt-[max(46em,calc(100vh-3.5em))]"
    >
      <div ref={stageRef} className="sticky top-[min(3.5em,calc(100vh-57.25em))] h-[57.25em] overflow-hidden bg-white">
        <div ref={worldRef} className="absolute left-[calc(50%-720px)] top-0 h-[916px] w-[1440px] origin-top will-change-transform">
          <div ref={topRef} className="absolute inset-0 will-change-[transform,opacity]">
            <h2 className="absolute left-[calc(50%-640px)] top-[144px] m-0 whitespace-nowrap font-editorial text-[56px] font-extralight leading-[64px] text-charcoal">
              <span className="t block">Small core team.</span>
              <span className="t block">Senior network.</span>
            </h2>
            <p className="t absolute left-[calc(50%-105px)] top-[155px] m-0 w-[600px] text-xl font-light leading-7 text-charcoal">
              Almost Human is two co-founders, plus a cooperative of senior specialists we’ve worked with for years. For every project we bring in exactly the people it needs, and every one of them is senior and hands-on. We work worldwide.
            </p>
            <div className="absolute left-[calc(50%-105px)] top-[324px] flex items-center gap-[50px]">
              {team.map((p) => (
                <div key={p.name} className="flex items-center gap-8">
                  <span className="relative block size-16 flex-none overflow-hidden bg-line">
                    <img src={p.photo} alt={p.name} className="size-full object-cover" />
                  </span>
                  <div className="flex flex-col gap-[18px] whitespace-nowrap text-ink">
                    <span className="t font-editorial text-2xl font-extralight leading-6">{p.name}</span>
                    <span className="flex items-start gap-6 text-sm">
                      <span className="t uppercase leading-6">{`[ ${p.role} ]`}</span>
                      <a href={p.href} target="_blank" rel="noopener" className="t leading-4 underline hover:opacity-60">LinkedIn ↗︎</a>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div ref={gzRef} className="pointer-events-none absolute inset-0 [transform-origin:50%_1021px] will-change-transform">
            <div
              ref={globeRef}
              aria-label="A globe turning slowly, with the places we have worked for and with"
              className="absolute left-1/2 top-[451px] -ml-[584px] h-[1099px] w-[1168px] overflow-hidden bg-white"
            >
              <canvas ref={cvRef} aria-hidden="true" className="absolute left-0 top-0 h-[1099px] w-[1168px]" />
              {cities.map(([name], i) => (
                <span
                  key={name}
                  ref={(el) => {
                    badgeRefs.current[i] = el
                  }}
                  className="t pointer-events-none absolute left-0 top-0 whitespace-nowrap bg-ink p-3 text-xs uppercase leading-3 text-white opacity-0 will-change-[transform,opacity,filter]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div ref={darkRef} className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
        </div>
      </div>
    </section>
  )
}
