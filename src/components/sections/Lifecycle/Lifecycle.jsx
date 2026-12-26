import { useEffect, useRef, useState } from 'react'
import { stages } from '../../../data/lifecycle'
import Reveal from '../../ui/Reveal'
import LifecycleScene from './LifecycleScene'
import useMediaQuery from '../../../hooks/useMediaQuery'

const pad = (n) => String(n + 1).padStart(2, '0')

/** Left column pins the headline and stage index; the eight stage panels scroll past on the right. */
function LifecycleStatic() {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const goTo = (i) => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <section id="approach-lifecycle" className="relative z-[3] bg-white text-charcoal">
      <div className="mx-auto grid gap-12 px-5 py-16 desk:grid-cols-[28.625em_1fr] desk:gap-[7.5em] desk:px-[5em] desk:py-[6.8em]">
        <div className="desk:sticky desk:top-[10em] desk:self-start">
          <h2 className="m-0 font-editorial text-[40px] font-extralight leading-[44px] desk:text-[3.5em] desk:leading-[1.1429em]">
            <span className="t block">We work at every</span>
            <span className="t block">stage, from a faint</span>
            <span className="t block">signal to a product</span>
            <span className="t block">people can’t do</span>
            <span className="t block">without.</span>
          </h2>
          <p className="t m-0 mt-8 max-w-[28em] text-base font-light leading-[26px] text-charcoal/70 desk:mt-[3em] desk:text-[1.375em] desk:leading-[1.45em]">
            Founders bring us a first idea, scaleups come to find their next shape, and enterprises come to build something new.
          </p>
          <ol className="m-0 mt-8 grid list-none grid-cols-2 gap-x-6 gap-y-2 p-0 font-label text-sm uppercase desk:mt-[3em] desk:block desk:text-[1.0875em]">
            {stages.map((s, i) => (
              <li key={s.name}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  className={`flex w-full items-center gap-3 border-0 bg-transparent py-1.5 text-left uppercase transition-colors duration-300 ${active === i ? 'text-charcoal' : 'text-charcoal/30 hover:text-charcoal/60'}`}
                >
                  <span className={`size-2 rounded-full transition-colors duration-300 ${active === i ? 'bg-charcoal' : 'bg-charcoal/20'}`} />
                  <span>{`${pad(i)}. ${s.name}`}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-16 desk:gap-[8em]">
          {stages.map((s, i) => (
            <article
              key={s.name}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-i={i}
              className="flex min-h-[22em] flex-col justify-center border-t border-line pt-10 desk:min-h-[32em]"
            >
              <Reveal>
                <p className="t m-0 font-label text-xs uppercase tracking-[0.02em] text-charcoal/50">{`[ Solutions • ${s.name} stage]`}</p>
                <h3 className="m-0 mt-6 font-editorial text-[34px] font-extralight leading-[38px] desk:text-[3.0em] desk:leading-[1.1em]">
                  <span className="t">{s.title}</span>
                </h3>
                <p className="t m-0 mt-6 max-w-[32em] text-base font-light leading-[26px] text-charcoal/75 desk:text-[1.25em] desk:leading-[1.6em]">
                  {s.copy}
                </p>
                <ul className="m-0 mt-8 flex list-none flex-wrap gap-3 p-0">
                  {s.solutions.map((sol) => (
                    <li key={sol}>
                      <a
                        href="#brief"
                        className="block rounded-full border border-line bg-white px-5 py-3 text-sm font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
                      >
                        {sol}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Lifecycle() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <LifecycleScene /> : <LifecycleStatic />
}
