import { useEffect, useRef, useState } from 'react'
import { approachCards, toolIcons } from '../../../data/approach'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const sm = (p) => {
  const c = clamp01(p)
  return c * c * (3 - 2 * c)
}
const sm5 = (x) => {
  const c = clamp01(x)
  return c * c * c * (c * (6 * c - 15) + 10)
}
const N = approachCards.length - 1
const RUNWAY = 3600 // design px of scrolling

const shot = [
  'left-[53px] top-[248.5px] h-[291.5px] w-[840px]',
  'left-[53px] top-[272.5px] h-[267.5px] w-[840px]',
  'left-[53px] top-[257px] h-[283px] w-[840px]',
]

function Tools() {
  const set = (
    <div className="flex flex-none [&>*]:mr-[45px] [&>*]:flex-none">
      {toolIcons.map((src) => (
        <img key={src} src={src} alt="" width="88" height="88" className="size-[99px]" />
      ))}
      <span className="grid size-[99px] place-items-center rounded-[22px] border-[1.375px] border-white/15">
        <img src="/assets/approach/tool-8.svg" alt="" width="18.225" height="29.333" className="h-[33px] w-[20.5px]" />
      </span>
    </div>
  )
  return (
    <div className="absolute inset-x-0 bottom-[138.88px] h-[99px] overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-[marquee_32s_linear_infinite]">
        {set}
        {set}
      </div>
    </div>
  )
}

/** Four cards that start as a slowly turning ring, open into a stack and then replace one another as you scroll. */
export default function ApproachScene() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const cardRefs = useRef([])
  const [titleIn, setTitleIn] = useState(false)

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    const world = worldRef.current
    const cards = cardRefs.current
    let goal = 0
    let cur = -1
    let raf = 0
    let last = 0
    let inView = true

    const frame = () => {
      raf = 0
      const u = parseFloat(getComputedStyle(document.querySelector('#root > div')).fontSize) / 16
      const sr = sec.getBoundingClientRect()
      const tr = stage.getBoundingClientRect()
      const Hd = tr.height / u
      const p = clamp01((tr.top - sr.top) / (RUNWAY * u))
      goal = clamp01((p - 0.03) / 0.94) * (N + 1)
      if (sr.top < window.innerHeight * 0.55) setTitleIn(true)

      world.style.transform = `translate3d(0, ${(((Hd - 938) / 2) * u).toFixed(1)}px, 0) scale(${u.toFixed(4)})`

      const now = performance.now()
      const gap = last ? (now - last) / 1000 : 0
      const dt = gap > 0 && gap < 0.1 ? gap : 1 / 60
      last = now
      cur = cur < 0 ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 7))
      if (Math.abs(goal - cur) < 0.0005) cur = goal

      const q = clamp01(cur)
      const c = Math.max(0, cur - 1)
      const n = Math.min(N, Math.floor(c))
      const f = c - n
      const pe = n + sm((f - 0.1) / 0.8)
      const spin = (now / 1000) * 14 + sm(q) * 200

      cards.forEach((el, i) => {
        if (!el) return
        const d = i - pe
        let y
        let s
        let o = 1
        let b = 1
        if (d >= 0) {
          y = d * 480
          s = 1 + 0.125 * Math.min(d, 1)
        } else {
          const mm = Math.max(d, -2)
          y = mm * 36
          s = 1 + mm * 0.05
          o = clamp01(1 + mm * 0.55)
          b = 1 + mm * 0.12
        }
        const dim = el.querySelector('[data-dim]')
        const h = el.querySelector('[data-h]')
        if (q < 1) {
          const e = sm5((q - (N - i) * 0.07) / 0.79)
          const th = ((((i * 90 + spin + 180) % 360) + 360) % 360) - 180
          const sr_ = 0.4
          const R = 380 * (1 - e)
          const yy = y * e - Math.sin(Math.PI * e) * 110
          const P = 2600
          const ta = (-10 * (1 - e) * Math.PI) / 180
          const rad = (th * (1 - e) * Math.PI) / 180
          const X = R * Math.sin(rad)
          const Z0 = R * Math.cos(rad)
          const Y1 = yy * Math.cos(ta) - Z0 * Math.sin(ta)
          const Z1 = yy * Math.sin(ta) + Z0 * Math.cos(ta)
          const kp = P / (P - Z1)
          el.style.transform = `translate3d(${(X * kp).toFixed(1)}px, ${(Y1 * kp).toFixed(1)}px, 0) perspective(${P}px) rotateX(${((ta * 180) / Math.PI).toFixed(2)}deg) rotateY(${(th * (1 - e)).toFixed(2)}deg) scale(${((sr_ + (s - sr_) * e) * kp).toFixed(4)})`
          const face = Math.cos((th * Math.PI) / 180)
          b *= 1 - (1 - e) * (face < 0 ? 0.5 + 0.2 * face : 0.12 * (1 - face))
          el.style.zIndex = Math.round(Z1 * 4) + 4000 + i
          el.style.opacity = '1'
          dim.style.opacity = b < 1 ? (1 - b).toFixed(3) : '0'
          if (h && i > 0) h.style.opacity = '1'
          return
        }
        el.style.transform = `translateY(${y.toFixed(1)}px) scale(${s.toFixed(4)})`
        el.style.opacity = o.toFixed(3)
        el.style.zIndex = i + 1
        dim.style.opacity = b < 1 ? (1 - b).toFixed(3) : '0'
        if (h && i > 0) h.style.opacity = (d >= 1 ? 0.12 : d > 0 ? 0.12 + 0.88 * (1 - d) : 1).toFixed(3)
      })
      if (Math.abs(cur - goal) > 0.0005 || (cur < 1 && inView)) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver((en) => {
      inView = en[0].isIntersecting
      if (inView) kick()
    })
    io.observe(sec)
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    }
  }, [])

  return (
    <section
      ref={secRef}
      id="approach"
      className="relative z-[3] -mt-[max(46em,calc(100vh-3.5em))] h-[calc(max(46em,100vh-3.5em)_*_2_+_225em)] bg-ink text-white"
    >
      <div ref={stageRef} className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-ink">
        <div ref={worldRef} className="absolute left-[calc(50%-720px)] top-0 h-[938px] w-[1440px] origin-top will-change-transform">
          <h2 className="absolute left-[247.5px] top-[150px] z-0 m-0 w-[945px] font-display text-[52px] font-semibold uppercase leading-[56px] tracking-[0.02em] [font-stretch:125%] text-white">
            <span className="-my-[0.3em] block overflow-hidden py-[0.3em]">
              <span className={`t block transition-transform duration-[1300ms] ease-out-soft ${titleIn ? 'translate-y-0' : 'translate-y-[calc(100%+0.4em)]'}`}>Our approach</span>
            </span>
          </h2>
          {approachCards.map((card, i) => (
            <article
              key={card.title}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className={`absolute left-[247.5px] top-[321px] h-[540px] w-[945px] origin-center overflow-hidden shadow-[0_4.5px_27px_rgba(57,67,76,.16)] will-change-[transform,opacity] ${card.dark ? 'border-[1.125px] border-slate bg-ink text-white' : 'bg-white text-charcoal'}`}
            >
              <h3
                data-h
                className={`t absolute left-[54px] m-0 whitespace-nowrap font-text text-[48px] font-normal leading-[31.5px] tracking-[-0.02em] ${card.dark ? 'top-[61.88px] text-white' : 'top-[63px] text-charcoal'}`}
              >
                {card.title}
              </h3>
              <p className={`t absolute left-[54px] m-0 w-[661.5px] text-[22.5px] font-light leading-[31.5px] ${card.dark ? 'top-[154.88px] text-white' : 'top-[156px] text-charcoal'}`}>
                {card.copy}
              </p>
              {card.dark ? (
                <Tools />
              ) : (
                <img src={card.image} alt="" className={`absolute block max-w-none object-cover ${shot[i - 1]}`} />
              )}
              <div data-dim className="pointer-events-none absolute inset-0 z-[5] bg-black opacity-0" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
