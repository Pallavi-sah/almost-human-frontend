import { useEffect, useRef } from 'react'
import briefCode from '../../../data/briefCode'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const sm = (p) => {
  const c = clamp01(p)
  return c * c * (3 - 2 * c)
}
const mocha =
  '[--bg:#141414] [--tx:#cdd6f4] [--sub:#a6adc8] [--ov:#7f849c] [--mauve:#c3a6f2] [--peach:#fab387] [--blue:#89b4fa] [--yellow:#f9e2af] [--green:#a6e3a1] [--teal:#94e2d5] [--sky:#89dceb] [--flag:#f2cdcd] [--cur:#b4befe]'

/** "Send a brief" banner: the code strip, headline and button build up as the section scrolls in; the footer then slides over it. */
export default function BriefBanner() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const stripRef = useRef(null)
  const headRef = useRef(null)
  const btnRef = useRef(null)
  const dimRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const frame = () => {
      raf = 0
      const stage = stageRef.current
      const u = parseFloat(getComputedStyle(document.querySelector('#root > div')).fontSize) / 16
      const nav = 56 * u
      const bt = secRef.current.getBoundingClientRect().top
      const h = stage.getBoundingClientRect().height
      const foot = document.getElementById('contact').getBoundingClientRect().top
      const kb = clamp01(1 - (bt - nav) / h)
      const kf = clamp01(1 - (foot - nav) / h)
      const b1 = sm((kb - 0.3) / 0.6)
      const b2 = sm((kb - 0.5) / 0.5)
      const b3 = sm((kb - 0.65) / 0.35)
      stripRef.current.style.transform = `translateY(${((1 - b1) * 100).toFixed(2)}%)`
      stripRef.current.style.opacity = Math.min(1, b1 * 3).toFixed(3)
      headRef.current.style.opacity = b2.toFixed(3)
      headRef.current.style.transform = `translateY(${((1 - b2) * 140).toFixed(1)}px)`
      btnRef.current.style.opacity = b3.toFixed(3)
      btnRef.current.style.transform = `translateY(${((1 - b3) * 80).toFixed(1)}px)`
      const cover = sm(kf)
      stage.style.transform = `translateY(${(cover * -64 * u).toFixed(1)}px) scale(${(1 - cover * 0.07).toFixed(4)})`
      dimRef.current.style.opacity = (cover * 0.5).toFixed(3)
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

  return (
    <section ref={secRef} aria-label="Send a brief" className="relative z-[3] h-[calc(max(46em,100vh-3.5em)_*_2.4)] bg-ink">
      <div ref={stageRef} className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-ink [transform-origin:50%_0] will-change-transform">
        <div className="pointer-events-none absolute inset-0">
          <div ref={stripRef} aria-hidden="true" className="absolute inset-y-0 left-0 flex opacity-0 will-change-transform">
            <div className="relative box-border w-[14.3125em] flex-none overflow-hidden border-r border-slate bg-[#1a1d34]">
              <pre
                className={`tc absolute inset-0 m-0 box-border overflow-hidden whitespace-pre pl-[19px] pt-[16.5px] font-label [--tfs:11.42px] [--tlh:16.53px] [font-size:var(--tfs)] [line-height:var(--tlh)] bg-[var(--bg)] text-[var(--tx)] ${mocha}`}
                dangerouslySetInnerHTML={{ __html: briefCode }}
              />
            </div>
            <div className="relative w-[12.5em] flex-none overflow-hidden">
              <img src="/assets/land/index-15.7e8e54ca.svg" alt="" className="absolute right-0 top-0 h-full w-[12.5em] max-w-none object-cover" />
            </div>
          </div>
          <div className="absolute left-[calc(50%-11.625em)] top-1/2 w-[48.125em] -translate-y-1/2">
            <h2 ref={headRef} className="m-0 mb-[1.2em] whitespace-nowrap font-editorial text-[3.75em] font-extralight leading-[1.0667] text-white opacity-0 will-change-[transform,opacity]">
              <span className="t block">Less guessing. More building.</span>
              <span className="t block">Starting with your brief.</span>
            </h2>
            <a
              ref={btnRef}
              href="#brief"
              className="roll pointer-events-auto inline-flex h-16 items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 text-lg font-medium leading-6 text-white opacity-0 transition-colors duration-200 will-change-[transform,opacity] hover:bg-white hover:text-charcoal [&:hover_img]:invert"
            >
              <span className="roll-t t">Send a brief</span>
              <img src="/assets/header/hero-arrow.svg" alt="" width="16" height="16" className="size-4 transition-[filter] duration-200" />
            </a>
          </div>
        </div>
        <div ref={dimRef} className="pointer-events-none absolute inset-0 z-[9] bg-black opacity-0" />
      </div>
    </section>
  )
}
