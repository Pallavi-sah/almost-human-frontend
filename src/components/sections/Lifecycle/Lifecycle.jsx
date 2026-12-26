import { useEffect, useRef, useState } from 'react'
import { stages } from '../../../data/lifecycle'
import Reveal from '../../ui/Reveal'
import LifecycleScene from './LifecycleScene'
import Adaptive from '../../ui/Adaptive'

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
      <div className="mx-auto grid gap-12 px-5 md:px-10 py-16">
        <div>
          <h2 className="m-0 font-editorial text-[40px] font-extralight leading-[44px]">
            <span className="t block">We work at every</span>
            <span className="t block">stage, from a faint</span>
            <span className="t block">signal to a product</span>
            <span className="t block">people can’t do</span>
            <span className="t block">without.</span>
          </h2>
          <p className="t m-0 mt-8 max-w-[28em] text-base font-light leading-[26px] text-charcoal/70">
            Founders bring us a first idea, scaleups come to find their next shape, and enterprises come to build something new.
          </p>
          <ol className="m-0 mt-8 grid list-none grid-cols-2 gap-x-6 gap-y-2 p-0 font-label text-sm uppercase">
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

        <div className="flex flex-col gap-16">
          {stages.map((s, i) => (
            <article
              key={s.name}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-i={i}
              className="flex min-h-[22em] flex-col justify-center border-t border-line pt-10"
            >
              <Reveal>
                <p className="t m-0 font-label text-xs uppercase tracking-[0.02em] text-charcoal/50">{`[ Solutions • ${s.name} stage]`}</p>
                <h3 className="m-0 mt-6 font-editorial text-[34px] font-extralight leading-[38px]">
                  <span className="t">{s.title}</span>
                </h3>
                <p className="t m-0 mt-6 max-w-[32em] text-base font-light leading-[26px] text-charcoal/75">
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
  return <Adaptive Desktop={LifecycleScene} Mobile={LifecycleStatic} />
}
