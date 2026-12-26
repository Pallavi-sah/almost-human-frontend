import { useState } from 'react'
import { faqs } from '../../../data/faq'
import { CALL_URL } from '../../../data/nav'
import Pill from '../../ui/Pill'

export default function Faq() {
  const [open, setOpen] = useState(null)
  return (
    <section id="faq" className="relative z-[7] bg-white text-charcoal shadow-[0_-40px_100px_rgba(0,0,0,.14)] desk:flex desk:min-h-[max(46em,calc(100vh-3.5em))] desk:items-center">
      <div className="mx-auto grid gap-9 px-5 md:px-10 py-16 desk:grid-cols-[32.5em_1fr] desk:items-start desk:gap-[5em] desk:px-[5em] desk:py-[8em]">
        <div className="desk:sticky desk:top-[9em]">
          <h2 className="m-0 font-display text-[2rem] font-semibold uppercase leading-[1.2] tracking-[0.02em] [font-stretch:125%] desk:text-[2.625em] desk:leading-[1.1429em]">
            <span className="t block">Frequently</span>
            <span className="t block">asked questions.</span>
          </h2>
          <p className="t m-0 mt-8 max-w-[27.5em] text-[17px] font-light leading-[27px] text-charcoal/70 desk:mt-[2.75em] desk:text-[1.1875em] desk:leading-[1.5789em]">
            Straight answers on cost, speed, ownership and how we work. Something missing? Ask us directly.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Pill variant="dark" size="lg" href={CALL_URL} target="_blank" rel="noopener" className="!h-14">
              Book a 30-min call
            </Pill>
            <a href="#brief" className="t border-b border-charcoal pb-0.5 text-base font-medium leading-6">
              Or send a brief
            </a>
          </div>
        </div>
        <div>
          {faqs.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div key={q} className="overflow-hidden border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group/q grid w-full grid-cols-[36px_minmax(0,1fr)_38px] items-center gap-x-2 border-0 bg-transparent py-[18px] text-left desk:grid-cols-[56px_minmax(0,1fr)_38px] desk:py-[1.125em]"
                >
                  <span className="font-label text-[13px] leading-5 text-charcoal/45">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-text text-lg font-normal leading-[25px] tracking-[-0.005em] transition-transform duration-[450ms] ease-out-soft group-hover/q:translate-x-1.5 desk:text-[1.3125em] desk:leading-7">
                    {q}
                  </span>
                  <span
                    className={`relative size-[38px] rounded-full border transition-colors duration-300 before:absolute before:left-3 before:right-3 before:top-[17.25px] before:h-[1.5px] before:transition-transform before:duration-[450ms] after:absolute after:left-3 after:right-3 after:top-[17.25px] after:h-[1.5px] after:transition-transform after:duration-[450ms] after:content-[''] before:content-[''] ${isOpen ? 'border-ink bg-ink before:bg-white after:bg-white after:rotate-0' : 'border-line before:bg-ink after:bg-ink after:rotate-90 group-hover/q:border-charcoal'}`}
                  />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-[450ms] ease-out-soft ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="m-0 pb-6 pl-[36px] pr-0 text-base font-light leading-[26px] text-charcoal/80 desk:pl-[64px] desk:pr-[52px] desk:text-[1.0625em] desk:leading-[1.5882em]">
                      {a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
