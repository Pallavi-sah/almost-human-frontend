import { useEffect, useRef } from 'react'
import FlipCard from './FlipCard'
import ServicesStatic from './ServicesStatic'
import terminalHtml from '../../../data/terminalHtml'
import { flowWords, serviceImages, services } from '../../../data/services'
import useMediaQuery from '../../../hooks/useMediaQuery'

const N = services.length
const DW = 1 // extra step the code and card stay
const SV0 = 2 // stop where the first service is open
const MAXPS = SV0 + N - 1
const STEP = 700 // design px of scrolling for one stop

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const ex = (a, b, x) => eio(clamp((x - a) / (b - a), 0, 1))
const sm3 = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const sm5 = (t) => {
  const c = clamp(t, 0, 1)
  return c * c * c * (c * (6 * c - 15) + 10)
}
const ez = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t, 0, 1))
const eo3 = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Pinned scene driven by scroll: the terminal types itself while the section rolls over the hero, the card lands,
 * then the headline builds and the four services open one after another like an accordion.
 * Every value is computed in 1440-wide design pixels (`u` scales them to the real screen).
 */
function ServicesScene() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const codeRef = useRef(null)
  const flipRef = useRef(null)
  const eyeRef = useRef(null)
  const flowRef = useRef(null)
  const accRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    const code = codeRef.current
    const flip = flipRef.current
    const eye = eyeRef.current
    const flow = flowRef.current
    const acc = accRef.current
    const card = cardRef.current
    const root = document.documentElement
    const panels = [...sec.querySelectorAll('[data-pn]')]
    const words = [...flow.querySelectorAll('[data-word]')]
    const arrows = [...flow.querySelectorAll('[data-arrow]')]
    const images = [...card.querySelectorAll('img')]

    // terminal lines
    const lines = [...code.querySelectorAll('.cl')].map((el) => {
      const len = parseInt(el.dataset.n || '0', 10)
      const kind = el.dataset.k
      return {
        inner: el.querySelector('.cl-i'),
        cur: el.querySelector('.cur'),
        len,
        w: kind === 'o' ? Math.max(4, len * 0.3) : kind === 'b' ? 3 : len,
        n: -1,
        s: 0,
      }
    })
    let totalW = 0
    lines.forEach((l) => {
      l.s = totalW
      totalW += l.w
    })
    let curLine = null
    const typeTo = (T) => {
      const pos = clamp(T, 0, 1) * totalW
      let active = null
      for (const l of lines) {
        const n = l.len ? Math.round(clamp((pos - l.s) / l.w, 0, 1) * l.len) : 0
        if (n !== l.n) {
          l.n = n
          l.inner.style.setProperty('--n', n)
        }
        if (l.len && n > 0 && n < l.len) active = l
      }
      if (!active) {
        let last = lines[0]
        for (const l of lines) if (l.len && l.n > 0) last = l
        active = last
      }
      if (curLine !== active) {
        curLine?.cur.classList.remove('on')
        curLine = active
        curLine?.cur.classList.add('on')
      }
    }

    let entry = 0
    let roll = 0
    let cur = 0
    let target = 0
    let raf = 0
    let last = 0

    const render = (ps, u) => {
      const W = 1440
      const Hs = stage.clientHeight / u
      const px = (v) => `${(v * u).toFixed(1)}px`
      const uu = clamp(ps, 0, 1)
      const o = clamp(ps - SV0, 0, N - 1)
      const q = clamp(ps + DW, 0, DW) / DW

      typeTo(0.32 * clamp((roll - 0.1) / 0.9, 0, 1) + 0.68 * ex(0, 1, q))

      // scene A -> B: the code fades, the card rises and tilts, the title is written below
      const b = ez(uu)
      code.style.opacity = (1 - ez(clamp(uu / 0.6, 0, 1))).toFixed(3)
      code.style.transform = `translate3d(0, ${px(-b * 40)}, 0)`
      const e = eo3(clamp(entry, 0, 1))
      const vC = clamp(ps - 1, 0, 1)
      const cx = ez(vC)
      const fy = (1 - e) * 170 - b * (Hs * 0.6) - cx * (Hs * 0.55)
      flip.style.opacity = (e * (1 - ez(clamp((vC - 0.05) / 0.3, 0, 1)))).toFixed(3)
      flip.style.transform = `translate3d(${px(-15 * b)}, ${px(fy)}, 0) rotate(${((1 - e) * 9 - b * 15.4 - cx * 4).toFixed(2)}deg) scale(${(0.94 + 0.06 * e).toFixed(3)})`
      flip.style.pointerEvents = e > 0.6 && uu < 0.05 ? 'auto' : 'none'

      // the headline row
      const accH = Math.round(Hs)
      const ty0 = Hs / 2 + 170 - 139.5
      const ey0 = Hs / 2 + 35 - 47
      words.forEach((w, i) => {
        const inn = 1 - ez(clamp((uu - (0.24 + i * 0.12)) / 0.34, 0, 1))
        const out = ez(clamp((vC - i * 0.07) / 0.3, 0, 1))
        w.style.transform = `translate3d(0, ${(inn * 170 - out * 150).toFixed(1)}%, 0)`
      })
      arrows.forEach((a, i) => {
        const k = ez(clamp((uu - (0.34 + i * 0.12)) / 0.3, 0, 1)) * (1 - ez(clamp((vC - 0.03 - i * 0.07) / 0.22, 0, 1)))
        a.style.opacity = k.toFixed(3)
        a.style.transform = `scaleX(${k.toFixed(3)})`
      })
      flow.style.opacity = uu > 0 && vC < 0.98 ? '1' : '0'
      flow.style.transform = `translate3d(0, ${px(ty0)}, 0) scale(1.159)`
      eye.style.opacity = (ez(clamp((uu - 0.18) / 0.3, 0, 1)) * (1 - ez(clamp(vC / 0.25, 0, 1)))).toFixed(3)
      eye.style.transform = `translate3d(0, ${px(ey0 - ez(clamp(vC / 0.3, 0, 1)) * 18)}, 0)`

      // where every panel sits for the current "open" position
      const ow = W - 140 * N
      const f = Math.min(N - 2, Math.floor(o))
      const tt = sm5(o - f)
      const g = f + 1
      const wf = ow - (ow - 140) * tt
      const wg = 140 + (ow - 140) * tt
      const left = []
      const width = []
      for (let i = 0; i < f; i++) {
        left[i] = 140 * i
        width[i] = 140
      }
      left[f] = 140 * f
      width[f] = wf
      left[g] = left[f] + wf + 140 * (1 - tt)
      width[g] = wg
      let x = left[g] + wg + 140 * tt
      for (let i = g + 1; i < N; i++) {
        left[i] = x
        width[i] = 140
        x += 140
      }

      // scene B -> C: the services open like a curtain from the middle of the screen
      const open = ez(clamp((vC - 0.22) / 0.56, 0, 1))
      const cut = `${((1 - open) * 50).toFixed(2)}%`
      const clip = open >= 1 ? 'none' : `inset(${cut} 0 ${cut} 0)`
      const reveal = ez(clamp((vC - 0.5) / 0.45, 0, 1))

      acc.style.height = px(accH)
      acc.style.clipPath = clip
      acc.style.visibility = open > 0 ? 'visible' : 'hidden'
      const rowsArea = Math.round(accH * 0.652)
      panels.forEach((p, i) => {
        const w = clamp((width[i] - 140) / (ow - 140), 0, 1)
        p.style.width = px(ow)
        p.style.transform = `translate3d(${px(left[i])}, 0, 0)`
        p.style.clipPath = `inset(0 ${px(ow - width[i])} 0 0)`
        const op = p.querySelector('[data-open]')
        const col = p.querySelector('[data-col]')
        op.style.width = px(ow)
        const wk = (a, c) => sm5(clamp((w - a) / (c - a), 0, 1))
        op.style.opacity = (wk(0.62, 0.97) * reveal).toFixed(3)
        op.style.pointerEvents = w > 0.6 && reveal > 0.6 ? 'auto' : 'none'
        const hd = op.querySelector('[data-hd]')
        hd.style.top = px(accH * 0.1125)
        hd.style.transform = `translate3d(0, ${px(Math.round((1 - Math.min(ez(clamp((vC - 0.5) / 0.4, 0, 1)), wk(0.55, 0.95))) * 30))}, 0)`
        const rows = op.querySelectorAll('li')
        rows.forEach((li, r) => {
          const k = Math.min(ez(clamp((vC - 0.58 - r * 0.06) / 0.3, 0, 1)), wk(0.58 + r * 0.05, 0.95 + r * 0.03))
          li.style.opacity = k.toFixed(3)
          li.style.transform = k >= 1 ? 'none' : `translate3d(0, ${px(Math.round((1 - k) * 22))}, 0)`
          const rh = Math.floor(rowsArea / rows.length)
          li.style.height = px(r === rows.length - 1 ? rowsArea - rh * (rows.length - 1) : rh)
        })
        const tk = ez(clamp((vC - 0.55 - i * 0.06) / 0.3, 0, 1))
        col.style.opacity = ((1 - sm3(0, 0.5, w)) * tk).toFixed(3)
        col.style.transform = tk >= 1 ? 'none' : `translate3d(0, ${px(Math.round((1 - tk) * 40))}, 0)`
        col.style.pointerEvents = w < 0.5 && tk > 0.6 ? 'auto' : 'none'
      })

      // the picture strip beside the open panel cross-fades between services
      const settle = 1 + 0.14 * (1 - ez(clamp((vC - 0.25) / 0.7, 0, 1)))
      card.style.transform = `translate3d(${px(left[f] + wf + tt * wg)}, ${px(Hs - accH)}, 0)`
      card.style.width = px(140)
      card.style.height = px(accH)
      card.style.clipPath = clip
      card.style.opacity = open > 0 ? '1' : '0'
      images.forEach((im, i) => {
        const d = o - i
        im.style.opacity = sm5(clamp(1 - Math.abs(d), 0, 1)).toFixed(3)
        im.style.transform = `translate3d(0, ${px(d * -26)}, 0) scale(${(settle * 1.04).toFixed(4)})`
      })
    }

    const frame = (now) => {
      raf = 0
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      const u = parseFloat(getComputedStyle(root.querySelector('#root > div')).fontSize) / 16
      const navH = 56 * u
      const sr = sec.getBoundingClientRect()
      const sh = stage.getBoundingClientRect()
      target = clamp((navH - sr.top) / (STEP * u) - DW, -DW, MAXPS)
      roll = clamp(1 - (sr.top - navH) / sh.height, 0, 1)
      root.style.setProperty('--par', roll.toFixed(3))
      const wantIn = roll > 0.985 ? 1 : 0
      entry = wantIn ? Math.min(1, entry + dt / 1.15) : Math.max(0, entry - dt / 0.45)
      cur += (target - cur) * (1 - Math.exp(-dt * 9))
      if (Math.abs(target - cur) < 0.0004) cur = target
      render(cur, u)
      if (cur !== target || entry !== wantIn) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()

    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      cancelAnimationFrame(raf)
      root.style.removeProperty('--par')
    }
  }, [])

  return (
    <section
      ref={secRef}
      id="services"
      className="relative z-[1] h-[calc(max(46em,100vh-3.5em)_+_262.5em)] bg-ink"
    >
      <div ref={stageRef} className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-ink text-white">
        <div
          ref={codeRef}
          aria-hidden="true"
          className="sv2-code pointer-events-none absolute left-0 top-0 z-[1] box-border h-full w-[73.625em] overflow-hidden whitespace-pre pb-0 pl-[3.75em] pt-[2.6875em] font-label text-[#cdd6f4] [--clh:1.2763em] [font-size:0.8413em] [line-height:var(--clh)] will-change-[transform,opacity]"
          dangerouslySetInnerHTML={{ __html: terminalHtml }}
        />
        <FlipCard
          style={{ opacity: 0 }}
          className="absolute left-1/2 top-1/2 z-[5] -ml-[15em] -mt-[20.0625em] h-[40.0625em] w-[30em] will-change-[transform,opacity]"
          ref={flipRef}
        />
        <p
          ref={eyeRef}
          className="t absolute inset-x-0 top-[2.9375em] z-[3] m-0 text-center font-label text-[0.875em] uppercase leading-4 text-white opacity-0"
        >
          [ What we can do for you ]
        </p>
        <div
          ref={flowRef}
          aria-label="Think it. Shape it. Ship it. Grow it."
          className="absolute inset-x-0 top-[7em] z-[3] flex items-center justify-center gap-[0.5em] whitespace-nowrap font-editorial text-[4.2345em] font-extralight leading-[0.8118em] opacity-0 [transform-origin:50%_50%]"
        >
          {flowWords.map((word, i) => (
            <span key={word} className="contents">
              <span className="-my-[0.3em] block overflow-hidden py-[0.3em]">
                <i data-word className="t block not-italic will-change-transform">
                  {word}
                </i>
              </span>
              {i < flowWords.length - 1 && (
                <img
                  data-arrow
                  src="/assets/sv2/flow-arrow.svg"
                  alt=""
                  width="88"
                  height="76"
                  className="h-[1.3em] w-[1.5em] flex-none [transform-origin:0_50%] will-change-[transform,opacity]"
                />
              )}
            </span>
          ))}
        </div>

        <div
          ref={accRef}
          className="invisible absolute bottom-0 left-0 z-[3] box-border w-full border-b border-slate text-white before:pointer-events-none before:absolute before:inset-x-0 before:top-[1em] before:z-[6] before:h-px before:bg-slate before:content-['']"
          style={{ height: '53.5em' }}
        >
          {services.map((s, i) => (
            <article
              key={s.title}
              data-pn
              className={`absolute inset-y-0 left-0 box-border w-[55em] overflow-hidden border-slate will-change-transform ${i === 0 ? '' : 'border-l'}`}
            >
              <div data-open className="absolute left-0 top-0 h-full w-[55em] opacity-0 will-change-[opacity]">
                <div data-hd className="absolute left-[2.5em] w-[45.875em]">
                  <p className="m-0 flex items-baseline gap-[1.75em] font-editorial font-extralight">
                    <span className="t text-[1.5938em] leading-9">{`0${i + 1}/04`}</span>
                    <span className="t text-[3.1875em] leading-9">{s.title}</span>
                  </p>
                  <p className="t m-0 mt-[1.9375em] text-[1.275em] font-light leading-[1.25em]">{s.sub}</p>
                </div>
                <ul className="absolute bottom-0 left-0 m-0 w-[55em] list-none bg-white p-0">
                  {s.rows.map((row) => (
                    <li key={row} className="box-border border-t border-line bg-white will-change-[transform,opacity]">
                      <a
                        href="#"
                        className="group/row flex h-full items-center justify-between px-[2.5em] text-[1.25em] leading-6 text-charcoal transition-colors duration-300 hover:bg-[#f3f3f3]"
                      >
                        <span className="t">{row}</span>
                        <img
                          src="/assets/sv2/row-arrow.svg"
                          alt=""
                          width="24"
                          height="24"
                          className="size-6 transition-transform duration-[350ms] ease-out-soft group-hover/row:translate-x-1.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                data-col
                href="#services"
                aria-label={`Open ${s.title}`}
                className="absolute left-0 top-0 block h-full w-[8.75em] text-white will-change-[opacity]"
              >
                <span className="absolute left-1/2 top-[calc(50%-14.9375em)] flex -translate-x-1/2 items-baseline gap-[1.5em] whitespace-nowrap font-editorial font-extralight [writing-mode:vertical-rl]">
                  <span className="t text-[1.25em] leading-7">{`0${i + 1}/04`}</span>
                  <span className="t text-[2.5em] leading-7">{s.title}</span>
                </span>
                <img
                  src="/assets/sv2/col-arrow.svg"
                  alt=""
                  width="24"
                  height="24"
                  className="absolute bottom-[calc(50%-14.9375em)] left-1/2 -ml-3 size-6"
                />
              </a>
            </article>
          ))}
        </div>

        <div
          ref={cardRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[4] overflow-hidden bg-line opacity-0 will-change-transform"
        >
          {serviceImages.map((src) => (
            <img key={src} src={src} alt="" width="280" height="1840" className="absolute inset-0 block size-full object-cover opacity-0 will-change-[opacity]" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <ServicesScene /> : <ServicesStatic />
}
