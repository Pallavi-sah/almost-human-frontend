import { useEffect, useRef } from 'react'
import FlipCard from './FlipCard'
import terminalHtml from '../../../data/terminalHtml'
import { flowWords, services } from '../../../data/services'
import Eyebrow from '../../ui/Eyebrow'

/** Phone and tablet version: no pinned scene, just the finished terminal, the card, the headline and all four services stacked. */
export default function ServicesStatic() {
  const codeRef = useRef(null)

  // show every terminal line complete
  useEffect(() => {
    codeRef.current.querySelectorAll('.cl').forEach((el) => {
      el.querySelector('.cl-i').style.setProperty('--n', el.dataset.n)
    })
  }, [])

  return (
    <section id="services" className="relative z-[1] flex flex-col bg-ink text-white">
      <div
        ref={codeRef}
        aria-hidden="true"
        className="sv2-code overflow-hidden whitespace-pre py-6 pl-4 font-label text-[#cdd6f4] [--clh:9.6px] [font-size:6.7px] [line-height:var(--clh)]"
        dangerouslySetInnerHTML={{ __html: terminalHtml }}
      />
      <FlipCard className="relative z-[5] -mb-0 mx-5 mt-[-140px] mb-10 text-[0.8em]" />
      <Eyebrow className="px-5 pt-12 leading-4">[ What we can do for you ]</Eyebrow>
      <div className="flex flex-wrap gap-x-2 gap-y-1 px-5 pb-9 pt-4 font-editorial text-[40px] font-extralight leading-[44px]">
        {flowWords.map((word, i) => (
          <span key={word} className="flex items-center gap-2">
            <span className="t">{word}</span>
            {i < flowWords.length - 1 && (
              <img src="/assets/sv2/flow-arrow.svg" alt="" width="88" height="76" className="h-[38px] w-11" />
            )}
          </span>
        ))}
      </div>
      {services.map((s, i) => (
        <article key={s.title} className="overflow-visible border-t border-slate pt-10">
          <div className="px-5">
            <p className="m-0 flex items-baseline gap-5 font-editorial font-extralight">
              <span className="t text-lg">{`0${i + 1}/04`}</span>
              <span className="t text-[34px] leading-[38px]">{s.title}</span>
            </p>
            <p className="t m-0 mt-4 text-base font-light leading-[22px]">{s.sub}</p>
          </div>
          <ul className="m-0 mt-7 list-none bg-white p-0">
            {s.rows.map((row) => (
              <li key={row} className="h-[72px] border-t border-line">
                <a href="#" className="flex h-full items-center justify-between px-5 text-xl text-charcoal">
                  <span className="t">{row}</span>
                  <img src="/assets/sv2/row-arrow.svg" alt="" width="24" height="24" className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  )
}
