import { useEffect, useRef } from 'react'
import briefCode from '../../../data/briefCode'
import { clamp01, smoothstep } from '../../../lib/math'
import { getDesignScale } from '../../../lib/designScale'
import { createScrollLoop } from '../../../lib/scrollLoop'
import Button from '../../ui/Button'
import TerminalPanel from '../../ui/TerminalPanel'

/** "Send a brief" banner: the code strip, headline and button build up as the section scrolls in; the footer then slides over it. */
export default function BriefBanner() {
  const secRef = useRef(null)
  const stageRef = useRef(null)
  const stripRef = useRef(null)
  const headRef = useRef(null)
  const btnRef = useRef(null)
  const dimRef = useRef(null)

  useEffect(() => {
    const frame = () => {
      const stage = stageRef.current
      const u = getDesignScale()
      const nav = 56 * u
      const bt = secRef.current.getBoundingClientRect().top
      const h = stage.getBoundingClientRect().height
      const foot = document.getElementById('contact').getBoundingClientRect().top
      const kb = clamp01(1 - (bt - nav) / h)
      const kf = clamp01(1 - (foot - nav) / h)
      const b1 = smoothstep((kb - 0.3) / 0.6)
      const b2 = smoothstep((kb - 0.5) / 0.5)
      const b3 = smoothstep((kb - 0.65) / 0.35)
      stripRef.current.style.transform = `translateY(${((1 - b1) * 100).toFixed(2)}%)`
      stripRef.current.style.opacity = Math.min(1, b1 * 3).toFixed(3)
      headRef.current.style.opacity = b2.toFixed(3)
      headRef.current.style.transform = `translateY(${((1 - b2) * 140).toFixed(1)}px)`
      btnRef.current.style.opacity = b3.toFixed(3)
      btnRef.current.style.transform = `translateY(${((1 - b3) * 80).toFixed(1)}px)`
      const cover = smoothstep(kf)
      stage.style.transform = `translateY(${(cover * -64 * u).toFixed(1)}px) scale(${(1 - cover * 0.07).toFixed(4)})`
      dimRef.current.style.opacity = (cover * 0.5).toFixed(3)
      return false
    }
    return createScrollLoop(frame).stop
  }, [])

  return (
    <section ref={secRef} aria-label="Send a brief" className="relative z-[3] h-[calc(max(46em,100vh-3.5em)_*_2.4)] bg-ink">
      <div ref={stageRef} className="sticky top-[3.5em] h-[max(46em,calc(100vh-3.5em))] overflow-hidden bg-ink [transform-origin:50%_0] will-change-transform">
        <div className="pointer-events-none absolute inset-0">
          <div ref={stripRef} aria-hidden="true" className="absolute inset-y-0 left-0 flex opacity-0 will-change-transform">
            <div className="relative box-border w-[14.3125em] flex-none overflow-hidden border-r border-slate bg-[#1a1d34]">
              <TerminalPanel
                theme="mocha"
                html={briefCode}
                className="absolute inset-0 pl-[19px] pt-[16.5px] [--tfs:11.42px] [--tlh:16.53px]"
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
            <Button
              ref={btnRef}
              size="xl"
              variant="outline"
              href="#brief"
              icon="/assets/header/hero-arrow.svg"
              className="pointer-events-auto opacity-0 will-change-[transform,opacity]"
            >
              Send a brief
            </Button>
          </div>
        </div>
        <div ref={dimRef} className="pointer-events-none absolute inset-0 z-[9] bg-black opacity-0" />
      </div>
    </section>
  )
}
