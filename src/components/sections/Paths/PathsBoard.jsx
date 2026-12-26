import { useEffect, useRef, useState } from 'react'
import { paths } from '../../../data/approach'

const NS = 'http://www.w3.org/2000/svg'
const R = 24
const WH = 1091
const PAD = 120

// mini preview cards on the board, in 1440-wide design pixels; d = depth for the pointer drift
const items = [
  { key: 'product', d: 0.9, x: 216, y: -16, rd: 1.6, label: 'Product', dots: [['P.L', 210, 74], ['P.R', 362, 74]] },
  { key: 'app', d: 1.0, x: 1072, y: -16, rd: 1.75, label: 'App store', dots: [['A.L', 1066, 74]] },
  { key: 'web', d: 1.15, x: -12, y: 344, rd: 1.9, label: 'Website & branding', dots: [['W.T', 53, 338], ['W.B', 53, 530]] },
  { key: 'pay', d: 0.85, x: 384, y: 816, rd: 2.05, label: 'Payments', dots: [['Y.L', 378, 906, true]] },
  { key: 'growth', d: 0.7, x: 984, y: 816, rd: 2.2, label: 'Growth', dots: [['G.L', 978, 906], ['G.R', 1130, 906]] },
]

const img = 'absolute block max-w-none [translate:var(--ix,0)_var(--iy,0)]'

function MiniBody({ k }) {
  if (k === 'product')
    return (
      <>
        <img loading="lazy" className={`${img} -left-[26px] top-1/2 -mt-[56px] h-[112px] w-[52px] -rotate-[11.7deg] rounded-sm object-cover`} src="/assets/tw/ct02.jpg" alt="" />
        <img loading="lazy" className={`${img} -right-[24px] top-1/2 -mt-[56px] h-[112px] w-[52px] rotate-[10.83deg] rounded-[3.5px] object-cover`} src="/assets/tw/ct03.jpg" alt="" />
        <img loading="lazy" className={`${img} left-1/2 top-1/2 -ml-[29px] -mt-[63px] h-[126px] w-[58px] rounded shadow-[0_0_8px_rgba(0,0,0,.24)] object-cover`} src="/assets/tw/ct01.jpg" alt="" />
        <img loading="lazy" className={`${img} -left-px top-1/2 -mt-[87px] h-[175px] w-[136px] object-cover`} src="/assets/tw/bpv01.jpg" alt="" />
      </>
    )
  if (k === 'app')
    return (
      <div className="absolute left-[13px] top-1/2 -mt-10 flex w-[108px] flex-col gap-4">
        <img src="/assets/tw/appstore.svg" alt="" width="108" height="32" />
        <img src="/assets/tw/gplay.svg" alt="" width="108" height="32" />
      </div>
    )
  if (k === 'web')
    return (
      <>
        <img loading="lazy" className={`${img} left-1/2 -top-px -ml-[101px] h-[152px] w-[203px] object-cover`} src="/assets/tw/scene2.jpg" alt="" />
        <img loading="lazy" className={`${img} left-1/2 -top-px -ml-[101px] h-[152px] w-[202px] object-cover`} src="/assets/tw/bp01.jpg" alt="" />
      </>
    )
  if (k === 'pay')
    return <img loading="lazy" className={`${img} -bottom-1.5 -left-1.5 h-[181px] w-[141px] object-cover`} src="/assets/tw/bpv05.jpg" alt="" />
  return (
    <>
      <p className="absolute inset-x-0 top-1 m-0 text-center text-xs leading-8 text-charcoal">MRR ↑ 18%</p>
      <p className="absolute inset-x-0 top-6 m-0 text-center text-xl font-semibold leading-8 text-charcoal">€148,920</p>
      {[63, 79, 95, 111].map((t) => (
        <img key={t} className="absolute left-[7px] h-px w-[120px]" style={{ top: t }} src="/assets/tw/grid.svg" alt="" />
      ))}
      <img className="absolute left-2 top-[55px] h-14 w-[119px]" src="/assets/tw/chartfill.svg" alt="" />
      <img className="absolute left-2 top-[55px] h-14 w-[119px]" src="/assets/tw/chart.svg" alt="" />
      <p className="absolute inset-x-0 top-[116px] m-0 text-center text-xs leading-8 text-slate opacity-70">1,240 active users</p>
    </>
  )
}

/** Pinned board: the world scrolls up through the stage, cards drift with the pointer and dashed lines follow them. */
export default function PathsBoard() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const svgRef = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    const world = worldRef.current
    const svg = svgRef.current
    const g = svg.querySelector('g')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    svg.setAttribute('viewBox', '-300 -100 2040 1300')

    const its = [...world.querySelectorAll('[data-it]')].map((el, i) => ({
      el,
      d: parseFloat(el.dataset.d),
      ph: i * 1.7,
      x: 0,
      y: 0,
      imgs: el.querySelectorAll('[data-in] img'),
    }))
    const A = {}
    its.forEach((it) =>
      it.el.querySelectorAll('[data-a]').forEach((dot) => {
        A[dot.dataset.a] = { x: parseFloat(dot.style.left) + 6, y: parseFloat(dot.style.top) + 6, it }
      }),
    )
    const pos = (k) => ({ x: A[k].x + A[k].it.x, y: A[k].y + A[k].it.y })
    const T = { x: 721, y: 258 }
    const LB = { x: 373, y: 403 }
    const RB = { x: 1067, y: 403 }
    const lines = [0, 1, 2, 3, 4].map((i) => {
      const p = document.createElementNS(NS, 'path')
      if (i >= 3) p.setAttribute('class', 'hi')
      g.appendChild(p)
      return p
    })
    const rounded = (pts) => {
      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
      for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1]
        const b = pts[i]
        const c = pts[i + 1]
        const l1 = Math.hypot(b.x - a.x, b.y - a.y)
        const l2 = Math.hypot(c.x - b.x, c.y - b.y)
        const r = Math.min(R, l1 / 2, l2 / 2)
        if (r < 0.5) {
          d += `L${b.x.toFixed(1)} ${b.y.toFixed(1)}`
          continue
        }
        const sx = b.x + ((a.x - b.x) / l1) * r
        const sy = b.y + ((a.y - b.y) / l1) * r
        const ex = b.x + ((c.x - b.x) / l2) * r
        const ey = b.y + ((c.y - b.y) / l2) * r
        d += `L${sx.toFixed(1)} ${sy.toFixed(1)}Q${b.x.toFixed(1)} ${b.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
      }
      const e = pts[pts.length - 1]
      return `${d}L${e.x.toFixed(1)} ${e.y.toFixed(1)}`
    }
    const draw = () => {
      const pl = pos('P.L')
      const pr = pos('P.R')
      const al = pos('A.L')
      const wt = pos('W.T')
      const wb = pos('W.B')
      const yl = pos('Y.L')
      const gl = pos('G.L')
      const gr = pos('G.R')
      const endX = 1740
      const set = (i, pts) => lines[i].setAttribute('d', rounded(pts))
      set(0, [pl, { x: wt.x, y: pl.y }, wt])
      set(1, [wb, { x: wb.x, y: yl.y }, yl, gl, gr, { x: endX, y: gr.y }])
      set(2, [pr, al])
      set(3, [T, { x: T.x, y: 318 }, { x: LB.x, y: 318 }, LB])
      set(4, [T, { x: T.x, y: 318 }, { x: RB.x, y: 318 }, RB])
    }

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const AMP = 22
    let raf = 0
    let last = 0
    let visible = false
    const t0 = performance.now()

    const slab = () => {
      const u = parseFloat(getComputedStyle(document.querySelector('#root > div')).fontSize) / 16
      const sr = sec.getBoundingClientRect()
      const tr = stage.getBoundingClientRect()
      const H = tr.height / u
      const nav = 56 * u
      const p = Math.min(1, Math.max(0, (nav - sr.top) / (1.5 * tr.height)))
      const pan = Math.max(0, PAD + WH + PAD - H)
      const y = PAD - Math.sin(Math.min(1, p / 0.88) * (Math.PI / 2)) * pan
      world.style.transform = `translate3d(0, ${(y * u).toFixed(1)}px, 0) scale(${u.toFixed(4)})`
      if (tr.top < window.innerHeight * 0.62) setShown(true)
    }

    const frame = (now) => {
      raf = 0
      if (!visible) return
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const k = 1 - Math.exp(-dt * 3.2)
      mouse.x += (mouse.tx - mouse.x) * k
      mouse.y += (mouse.ty - mouse.y) * k
      slab()
      const tt = (now - t0) / 1000
      let moved = 0
      its.forEach((it) => {
        const fx = reduced ? 0 : Math.sin(tt * 0.55 + it.ph) * 3
        const fy = reduced ? 0 : Math.cos(tt * 0.47 + it.ph * 1.3) * 3
        const nx = mouse.x * AMP * it.d + fx
        const ny = mouse.y * AMP * it.d + fy
        moved += Math.abs(nx - it.x) + Math.abs(ny - it.y)
        it.x = nx
        it.y = ny
        it.el.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0)`
        const ix = `${(mouse.x * 5 * it.d).toFixed(2)}px`
        const iy = `${(mouse.y * 5 * it.d).toFixed(2)}px`
        it.imgs.forEach((im) => {
          im.style.setProperty('--ix', ix)
          im.style.setProperty('--iy', iy)
        })
      })
      if (moved > 0.004) draw()
      raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    const onMove = (e) => {
      if (!visible) return
      const b = sec.getBoundingClientRect()
      const vis = Math.min(b.bottom, window.innerHeight) - Math.max(b.top, 0)
      const cx = b.left + b.width / 2
      const cy = Math.max(b.top, 0) + vis / 2
      mouse.tx = Math.max(-1, Math.min(1, (e.clientX - cx) / (b.width / 2)))
      mouse.ty = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(1, vis / 2)))
    }
    const io = new IntersectionObserver((en) => {
      visible = en[0].isIntersecting
      if (visible) kick()
    })
    io.observe(sec)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', slab)
    draw()
    slab()
    return () => {
      cancelAnimationFrame(raf)
      lines.forEach((p) => p.remove())
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', slab)
    }
  }, [])

  const rise = (delay) => ({ transitionDelay: `${delay}s` })
  const riseCls = shown ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-[22px] scale-[.96]'

  return (
    <section ref={secRef} id="work" className="relative z-[2] h-[calc(max(46em,100vh-3.5em)_*_2.5)] text-white">
      <div ref={stageRef} className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-ink">
        <div ref={worldRef} className="absolute left-[calc(50%-720px)] top-0 h-[1091px] w-[1440px] origin-top will-change-transform">
          <svg
            ref={svgRef}
            aria-hidden="true"
            className={`pointer-events-none absolute -left-[300px] -top-[100px] z-[1] h-[1300px] w-[2040px] overflow-hidden transition-[clip-path] duration-[2600ms] delay-[1900ms] ease-[cubic-bezier(.45,0,.2,1)] [&_path]:fill-none [&_path]:stroke-[#343434] [&_path]:[stroke-dasharray:4_4] [&_path]:animate-[dash-flow_1.4s_linear_infinite] [&_path.hi]:[stroke-dasharray:6_5] ${shown ? '[clip-path:inset(0)]' : '[clip-path:inset(0_0_100%_0)]'}`}
          >
            <g />
          </svg>

          {items.map((it) => (
            <div key={it.key} data-it data-d={it.d} className="absolute left-0 top-0 z-[4] size-0 will-change-transform">
              <div
                className={`absolute h-[192px] w-[152px] overflow-hidden rounded-2xl bg-[#0a0a0a] transition-[opacity,transform] duration-[1400ms] ease-out-soft ${riseCls}`}
                style={{ left: it.x, top: it.y, ...rise(it.rd) }}
              >
                <p className="t absolute inset-x-0 top-[160px] m-0 flex h-8 items-center justify-center whitespace-nowrap text-sm leading-8">{it.label}</p>
                <div
                  data-in
                  className={`absolute left-2 top-2 box-border h-[152px] w-[136px] overflow-hidden rounded-xl border bg-white ${it.key === 'app' ? 'border-[#bbb]' : it.key === 'growth' ? 'border-white' : 'border-slate'}`}
                >
                  <MiniBody k={it.key} />
                </div>
              </div>
              {it.dots.map(([a, x, y, wh]) => (
                <i
                  key={a}
                  data-a={a}
                  className={`absolute z-[2] box-border size-3 rounded-full border transition-opacity duration-[800ms] delay-[2600ms] ${wh ? 'border-[#bbb] bg-white' : 'border-slate bg-ink'} ${shown ? 'opacity-100' : 'opacity-0'}`}
                  style={{ left: x, top: y }}
                />
              ))}
            </div>
          ))}

          <h2 className="absolute inset-x-0 top-[133px] z-[3] m-0 text-center font-editorial text-[64px] font-extralight leading-[64px] text-white">
            <span className="-my-[0.3em] block overflow-hidden py-[0.3em]">
              <span
                className={`t block whitespace-nowrap transition-transform duration-[1400ms] delay-[50ms] ease-out-soft ${shown ? 'translate-y-0' : 'translate-y-[calc(100%+0.4em)]'}`}
              >
                Two ways to build with us.
              </span>
            </span>
          </h2>

          <div className="absolute left-[113px] top-[403px] z-[2] flex w-[1214px] gap-[174px]">
            {paths.map((p, i) => (
              <article
                key={p.title}
                className={`box-border flex w-[520px] flex-col items-center gap-[57px] bg-white px-10 pb-10 pt-12 text-center text-charcoal transition-[opacity,transform] duration-[1400ms] ease-out-soft ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={rise(0.35 + i * 0.15)}
              >
                <h3 className="t m-0 whitespace-nowrap font-editorial text-[48px] font-extralight leading-7">{p.title}</h3>
                <p className="t m-0 text-xl font-light leading-8">{p.copy}</p>
                <a
                  href={p.href}
                  className="roll group flex h-12 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-4 text-base font-medium leading-6 text-white transition-colors duration-[250ms] hover:bg-slate"
                >
                  <span className="roll-t t">Learn more</span>
                  <img src="/assets/tw/arrow.svg" alt="" width="16" height="16" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </article>
            ))}
          </div>

          {[[715, 252], [367, 397], [1061, 397]].map(([x, y], i) => (
            <i
              key={x}
              aria-hidden="true"
              className={`absolute z-[4] box-border size-3 rounded-full border border-white bg-[#34a7ff] transition-opacity duration-[800ms] ${shown ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: x, top: y, transitionDelay: i === 0 ? '1s' : '1.3s' }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
