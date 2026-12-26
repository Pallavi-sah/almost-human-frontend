import { useEffect, useRef, useState } from 'react'
import { codeFull, codeTall, ringDots, ringLabels, stagePanels } from '../../../data/lifecycleScene'

const REV = 2600 // design px of scrolling for the reveal, then one stage per STEP
const STEP = 700
const N6 = 7
const CX = 334.46
const CY = 417.36
const RR = 173.7

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const sm = (p) => {
  const c = clamp01(p)
  return c * c * (3 - 2 * c)
}
const norm = (a) => ((a + 540) % 360) - 180
const lines = ['We work at every', 'stage, from a faint', 'signal to a product', 'people can’t do', 'without.']
const follower = (rate) => {
  let last = 0
  return (cur, tgt) => {
    const now = performance.now()
    const gap = last ? (now - last) / 1000 : 0
    const dt = gap > 0 && gap < 0.1 ? gap : 1 / 60
    last = now
    return cur + (tgt - cur) * (1 - Math.exp(-dt * rate))
  }
}

// terminal colour themes (Catppuccin) used by the two code panels
const themes = {
  macchiato: '[--bg:#1a1d34] [--tx:#cad3f5] [--sub:#a5adcb] [--ov:#8087a2] [--mauve:#c6a0f6] [--peach:#f5a97f] [--blue:#8aadf4] [--yellow:#eed49f] [--green:#a6da95] [--teal:#8bd5ca] [--sky:#91d7e3] [--flag:#f0c6c6] [--cur:#f4dbd6]',
  latte: '[--bg:#f5f5f7] [--tx:#4c4f69] [--sub:#6c6f85] [--ov:#8c8fa1] [--mauve:#9358e0] [--peach:#fe640b] [--blue:#1e66f5] [--yellow:#df8e1d] [--green:#40a02b] [--teal:#179299] [--sky:#04a5e5] [--flag:#dd7878] [--cur:#4c4f69]',
}

/**
 * One pinned stage: the ring of eight stages slides to the centre while the dark panel grows over the screen,
 * then the ring grows and drops until only its top arc shows, and each scroll step turns it to the next stage.
 */
export default function LifecycleScene() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const panelRef = useRef(null)
  const leftRef = useRef(null)
  const codeRef = useRef(null)
  const tallRef = useRef(null)
  const circleRef = useRef(null)
  const dotRefs = useRef([])
  const labRefs = useRef([])
  const spokeRefs = useRef([])
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const sec = secRef.current
    const stage = stageRef.current
    const world = worldRef.current
    const panel = panelRef.current
    const left = leftRef.current
    const code = codeRef.current
    const tall = tallRef.current
    const circle = circleRef.current
    const dots = dotRefs.current
    const labs = labRefs.current
    const spokes = spokeRefs.current

    const ang = ringDots
      .map((d) => {
        const x = d.left + 3.92 - CX
        const y = d.top + 3.92 - CY
        return (Math.atan2(x, -y) * 180) / Math.PI
      })
      .map((a) => (a < -1 ? a + 360 : a))
    ang.push(360)

    let tgt = 0
    let cur = -1
    let goalSt = 0
    let curSt = -1
    let w6 = 0
    let w6Start = 0
    let raf = 0
    const follow6 = follower(9)
    const followSt = follower(9)
    const mixc = (t) => {
      const v = Math.round(0x38 + (0xff - 0x38) * t)
      return `rgb(${v},${v},${v})`
    }

    const place = (st, g) => {
      const i0 = Math.min(N6, Math.floor(st))
      const f = st - i0
      const th = ang[i0] + (ang[i0 + 1] - ang[i0]) * f
      dots.forEach((d, i) => {
        const ph = norm(ang[i] - th)
        const r = (ph * Math.PI) / 180
        const s = Math.sin(r)
        const c = Math.cos(r)
        const t = Math.max(-1, Math.min(1, s * 2.2))
        const x = CX + RR * s
        const y = CY - RR * c
        const act = Math.max(0, 1 - Math.abs(ph) / 50)
        const colour = mixc(1 - g * (1 - act))
        d.style.transform = `translate(${(x - 3.92).toFixed(2)}px, ${(y - 3.92).toFixed(2)}px)`
        d.style.background = colour
        const l = labs[i]
        l.style.color = colour
        l.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(calc(${(-50 * (1 - t)).toFixed(1)}% + ${(t * 14).toFixed(1)}px), calc(${(-50 - 50 * c).toFixed(1)}% + ${(-c * 9).toFixed(1)}px))`
      })
      spokes.forEach((pn, k) => {
        const dd = k - st
        const a = Math.abs(dd)
        pn.style.visibility = a < 0.55 ? 'inherit' : 'hidden'
        pn.style.transform = a < 0.001 ? '' : `rotate(${(dd * 40).toFixed(3)}deg)`
        pn.style.opacity = a < 0.001 ? '' : Math.max(0, 1 - a * 1.9).toFixed(3)
      })
    }

    const frame = () => {
      raf = 0
      const u = parseFloat(getComputedStyle(document.querySelector('#root > div')).fontSize) / 16
      const sr = sec.getBoundingClientRect()
      const tr = stage.getBoundingClientRect()
      const scrolled = (tr.top - sr.top) / u
      const Hd = tr.height / u
      world.style.transform = `translate3d(0, ${(((Hd - 840) / 2) * u).toFixed(1)}px, 0) scale(${u.toFixed(4)})`

      if (!w6Start && sr.top < window.innerHeight * 0.6) {
        w6Start = performance.now()
        setEntered(true)
      }
      if (w6Start) {
        const t = clamp01((performance.now() - w6Start - 150) / 1500)
        w6 = 1 - Math.pow(1 - t, 3)
      }

      const pr = clamp01(scrolled / REV)
      tgt = clamp01((pr - 0.04) / 0.92)
      cur = cur < 0 ? tgt : follow6(cur, tgt)
      if (Math.abs(tgt - cur) < 0.0005) cur = tgt
      const g67raw = clamp01((scrolled - REV) / (STEP * N6 * 0.96))
      goalSt = g67raw * N6
      curSt = curSt < 0 ? goalSt : followSt(curSt, goalSt)
      if (Math.abs(goalSt - curSt) < 0.0005) curSt = goalSt
      const n = Math.min(N6, Math.floor(curSt))
      const fr = curSt - n
      const pe = n >= N6 ? N6 : n + sm((fr - 0.18) / 0.64)

      const e67 = sm(cur / 0.26)
      const g67 = sm((cur - 0.24) / 0.34)
      const set = (k, v) => stage.style.setProperty(k, v.toFixed(4))
      set('--r1', sm((cur - 0.52) / 0.22))
      set('--r2', sm((cur - 0.58) / 0.22))
      set('--r3', sm((cur - 0.62) / 0.24))
      set('--r4', sm((cur - 0.7) / 0.24))
      set('--r5', sm((cur - 0.78) / 0.22))

      panel.style.clipPath = `inset(${(840 * (1 - w6)).toFixed(1)}px ${(148 * (1 - e67)).toFixed(1)}px 0 ${(600 * (1 - e67)).toFixed(1)}px)`
      left.style.opacity = Math.max(0, 1 - e67 * 1.6).toFixed(3)
      left.style.transform = `translateY(${(-e67 * 50).toFixed(1)}px)`
      code.style.transform = `translateX(${(e67 * 130).toFixed(1)}%)`
      tall.style.translate = `0 ${((0.5 + cur * 0.5 - 0.5) * -36).toFixed(2)}px`
      circle.style.transform = `translate(${(e67 * -212.8).toFixed(2)}px, ${(g67 * 649).toFixed(2)}px) scale(${(1 + g67 * 0.989).toFixed(4)})`
      place(pe, g67)

      if (cur !== tgt || curSt !== goalSt || (w6Start && w6 < 1)) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    }
  }, [])

  const fade = (i) => ({ transitionDelay: `${0.9 + i * 0.275}s` })

  return (
    <section
      ref={secRef}
      id="approach-lifecycle"
      className="relative z-[3] h-[calc(max(46em,100vh-3.5em)_*_2_+_468.75em)] bg-white text-charcoal"
    >
      <div
        ref={stageRef}
        className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-white [--r1:0] [--r2:0] [--r3:0] [--r4:0] [--r5:0]"
      >
        <div ref={worldRef} className="absolute left-[calc(50%-720px)] top-0 h-[840px] w-[1440px] origin-top will-change-transform">
          <div ref={panelRef} aria-hidden="true" className="absolute inset-x-0 top-0 h-[840px] bg-ink" style={{ clipPath: 'inset(840px 148px 0 600px)' }} />

          <div ref={leftRef} className="absolute inset-0 will-change-[transform,opacity]">
            <h2 className="absolute left-20 top-[109px] m-0 w-[458px] font-editorial text-[56px] font-extralight leading-[64px] text-charcoal" aria-label="We work at every stage, from a faint signal to a product people can’t do without.">
              {lines.map((l) => (
                <span key={l} className="-my-[0.3em] block overflow-hidden py-[0.3em]">
                  <span className="t block">{l}</span>
                </span>
              ))}
            </h2>
            <p className="t absolute left-20 top-[603px] m-0 w-[458px] text-[28px] font-light leading-8 text-charcoal">
              Founders bring us a first idea, scaleups come to find their next shape, and enterprises come to build something new.
            </p>
          </div>

          <div ref={codeRef} aria-hidden="true" className="absolute left-[1292px] top-0 h-[856px] w-[240px] overflow-hidden bg-[#1a1d34] will-change-transform">
            <pre
              ref={tallRef}
              className={`tc absolute left-0 top-[-16px] m-0 box-border h-[872px] w-[180px] overflow-hidden whitespace-pre pl-[12.5px] pt-[13.5px] font-label [--tfs:9.35px] [--tlh:13.55px] [font-size:var(--tfs)] [line-height:var(--tlh)] bg-[var(--bg)] text-[var(--tx)] ${themes.latte}`}
              dangerouslySetInnerHTML={{ __html: codeTall }}
            />
            <pre
              className={`tc absolute left-0 top-[794px] m-0 box-border h-[397px] w-[421px] overflow-hidden whitespace-pre pl-[27.5px] pt-[29.6px] font-label [--tfs:10.19px] [--tlh:14.05px] [font-size:var(--tfs)] [line-height:var(--tlh)] bg-[var(--bg)] text-[var(--tx)] ${themes.macchiato}`}
              dangerouslySetInnerHTML={{ __html: codeFull }}
            />
          </div>

          <div ref={circleRef} aria-hidden="true" className="absolute left-[600px] top-0 h-[840px] w-[692px] text-white [transform-origin:334.46px_417.36px] will-change-transform">
            <svg className="absolute left-[160.21px] top-[243.11px] overflow-visible" width="348.498" height="348.498" viewBox="0 0 348.498 348.498">
              <circle
                cx="174.249"
                cy="174.249"
                r="173.696"
                strokeWidth="1.10555"
                stroke="white"
                opacity=".24"
                fill="none"
                transform="rotate(-90 174.249 174.249)"
                style={{ strokeDasharray: 1091.4, strokeDashoffset: entered ? 0 : 1091.4, transition: 'stroke-dashoffset 2.2s cubic-bezier(.45,0,.2,1) .9s' }}
              />
            </svg>
            {ringDots.map((d, i) => (
              <span
                key={`d${i}`}
                ref={(el) => {
                  dotRefs.current[i] = el
                }}
                className={`absolute left-0 top-0 size-[7.841px] rounded-full bg-white transition-opacity duration-500 ${entered ? 'opacity-100' : 'opacity-0'}`}
                style={fade(i)}
              />
            ))}
            {ringLabels.map((l, i) => (
              <span
                key={l.text}
                ref={(el) => {
                  labRefs.current[i] = el
                }}
                className={`t absolute left-0 top-0 whitespace-nowrap text-left font-label text-[17.425px] uppercase leading-[24.395px] transition-opacity duration-700 ${entered ? 'opacity-90' : 'opacity-0'}`}
                style={fade(i)}
              >
                {l.text}
              </span>
            ))}
          </div>

          {stagePanels.map((p, k) => (
            <div
              key={p.eyebrow}
              ref={(el) => {
                spokeRefs.current[k] = el
              }}
              className={`pointer-events-none absolute inset-0 [transform-origin:721.66px_1066.4px] will-change-[transform,opacity] ${k ? 'invisible' : ''}`}
            >
              <p
                className="t absolute left-10 top-[72px] m-0 whitespace-nowrap font-label text-sm uppercase leading-7 text-[#5a5a5a]"
                style={{ opacity: 'var(--r1)', transform: 'translateY(calc((1 - var(--r1)) * 90px))' }}
              >
                {p.eyebrow}
              </p>
              <h2
                className="t absolute left-10 top-[119px] m-0 whitespace-nowrap font-editorial text-[48px] font-extralight leading-[52px] text-white"
                style={{ opacity: 'var(--r1)', transform: 'translateY(calc((1 - var(--r1)) * 120px))' }}
              >
                {p.h}
              </h2>
              <p
                className="t absolute top-[142px] m-0 text-xl font-extralight leading-7 text-white"
                style={{ left: p.left, width: p.width, opacity: 'var(--r2)', transform: 'translateY(calc((1 - var(--r2)) * 120px))' }}
              >
                {p.copy}
              </p>
              <div className="absolute left-0 top-[382px] flex h-24 w-[1336px] overflow-hidden">
                {p.items.map((it, j) => {
                  const r = j === 0 ? 'var(--r3)' : j === 1 ? 'var(--r4)' : 'var(--r5)'
                  return (
                    <a
                      key={it}
                      href="#brief"
                      className="pointer-events-auto relative flex h-24 flex-[1_0_267px] items-center justify-center whitespace-nowrap border-r border-slate bg-white px-4 text-center text-base leading-6 text-black transition-colors duration-[250ms] hover:bg-line"
                      style={{ opacity: r, transform: `translateY(calc((1 - ${r}) * 260px))` }}
                    >
                      <span className="t">{it}</span>
                    </a>
                  )
                })}
              </div>
              <img src={p.strip} alt="" width="104" height="860" className="pointer-events-none absolute left-[1336px] top-0 h-[840px] w-[104px] max-w-none object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
