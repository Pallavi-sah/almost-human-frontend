import { useEffect, useState } from 'react'

// beats of the opening screen (ms): claim, claim, logo, then the screen wipes away
const BEATS = [200, 1650, 3250]
const END = 4400
const WIPE = 900

/** Opening screen: "Less guessing." → "More building." → logo, with a loading bar, then it wipes up to reveal the page. */
export default function Intro() {
  const [phase, setPhase] = useState(-1)
  const [pct, setPct] = useState(0)
  const [gone, setGone] = useState(() => sessionStorage.getItem('intro-seen') === '1')
  const [wipe, setWipe] = useState(false)

  useEffect(() => {
    if (gone) return undefined
    document.documentElement.style.overflow = 'hidden'
    const timers = BEATS.map((t, i) => setTimeout(() => setPhase(i), t))
    timers.push(setTimeout(() => setPhase(3), 3250 + 1100))
    timers.push(setTimeout(() => setWipe(true), END))
    timers.push(
      setTimeout(() => {
        document.documentElement.style.overflow = ''
        try {
          sessionStorage.setItem('intro-seen', '1')
        } catch {
          /* private mode: the intro just plays again next time */
        }
        setGone(true)
      }, END + WIPE),
    )
    const start = performance.now()
    let raf = 0
    const PTS = [[0, 0], [0.16, 0.14], [0.58, 0.68], [0.8, 0.9], [0.94, 0.99], [1, 1]]
    const tick = (now) => {
      const u = Math.min(1, (now - start) / 3500)
      let p = 1
      for (let i = 1; i < PTS.length; i++) {
        if (u <= PTS[i][0]) {
          const [x0, y0] = PTS[i - 1]
          const [x1, y1] = PTS[i]
          p = y0 + (y1 - y0) * ((u - x0) / (x1 - x0))
          break
        }
      }
      setPct(Math.round(p * 100))
      if (u < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(raf)
      document.documentElement.style.overflow = ''
    }
  }, [gone])

  if (gone) return null

  const word = (i, text) => (
    <span className="-my-[0.3em] block overflow-hidden py-[0.3em]">
      <span
        className={`block whitespace-nowrap transition-[transform,opacity] duration-[700ms] ease-out-soft ${phase === i ? 'translate-y-0 opacity-100' : phase > i ? '-translate-y-[55%] opacity-0' : 'translate-y-[105%] opacity-0'}`}
      >
        {text}
      </span>
    </span>
  )

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-ink text-white transition-transform ease-[cubic-bezier(.65,0,.35,1)] ${wipe ? '-translate-y-full' : 'translate-y-0'}`}
      style={{ transitionDuration: `${WIPE}ms` }}
    >
      <div className="relative text-center font-editorial text-[44px] font-extralight leading-none desk:text-[5.5rem]">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">{phase <= 1 && word(phase === 1 ? 1 : 0, phase === 1 ? 'More building.' : 'Less guessing.')}</div>
        <div className={`transition-opacity duration-700 ${phase >= 2 && phase < 3 ? 'opacity-100' : 'opacity-0'}`}>
          <img src="/assets/intro/logo.svg" alt="" className="mx-auto h-16 w-auto" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-slate">
        <i className="absolute inset-y-0 left-0 bg-white" style={{ width: `${pct}%` }} />
        <span className="absolute bottom-3 font-label text-xs" style={{ left: `calc(${pct}% - 1.6em)` }}>{pct}%</span>
      </div>
    </div>
  )
}
