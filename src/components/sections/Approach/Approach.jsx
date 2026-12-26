import Reveal from '../../ui/Reveal'
import { approachCards, toolIcons } from '../../../data/approach'
import ApproachScene from './ApproachScene'
import useMediaQuery from '../../../hooks/useMediaQuery'

function ToolsMarquee() {
  const set = (
    <div className="flex flex-none [&>*]:mr-[2.8125em] [&>*]:flex-none">
      {toolIcons.map((src) => (
        <img key={src} src={src} alt="" width="88" height="88" className="size-[6.1875em]" />
      ))}
      <span className="grid size-[6.1875em] place-items-center rounded-[1.375em] border-[1.4px] border-white/15">
        <img src="/assets/approach/tool-8.svg" alt="" width="18.225" height="29.333" className="h-[2.0625em] w-[1.28em]" />
      </span>
    </div>
  )
  return (
    <div className="absolute inset-x-0 bottom-[8.68em] h-[6.1875em] overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-[marquee_32s_linear_infinite]">
        {set}
        {set}
      </div>
    </div>
  )
}

/** Four cards that stack on top of each other as the page scrolls past them. */
function ApproachStatic() {
  return (
    <section id="approach" className="relative z-[3] bg-ink text-white">
      <div className="mx-auto px-5 pb-16 pt-16 desk:px-0 desk:pt-[9.375em]">
        <div className="mx-auto desk:w-[59.0625em]">
          <h2 className="m-0 font-display text-[1.875rem] font-semibold uppercase leading-[1.1] tracking-[0.02em] [font-stretch:125%] text-white desk:text-[3.25em] desk:leading-[1.0769em]">
            <span className="t">Our approach</span>
          </h2>
        </div>
        <div className="mx-auto mt-10 flex flex-col gap-5 desk:mt-12 desk:block desk:w-[59.0625em]">
          {approachCards.map((c, i) => (
            <div key={c.title} className="desk:sticky desk:pb-[8em]" style={{ top: `${5.5 + i * 0.9}em`, zIndex: i + 1 }}>
              <Reveal
                variant="fade"
                className={`relative h-[26em] overflow-hidden shadow-[0_4.5px_27px_rgba(57,67,76,.16)] desk:h-[33.75em] ${c.dark ? 'border border-slate bg-ink text-white' : 'bg-white text-charcoal'}`}
              >
                <h3 className="t absolute left-5 top-8 m-0 max-w-[calc(100%-2.5rem)] font-text text-[26px] font-normal leading-8 tracking-[-0.02em] desk:left-[3.375em] desk:top-[3.9em] desk:max-w-none desk:whitespace-nowrap desk:text-[3em] desk:leading-[0.65625em]">
                  {c.title}
                </h3>
                <p className="t absolute left-5 top-[88px] m-0 w-[calc(100%-2.5rem)] text-base font-light leading-6 desk:left-[3.84em] desk:top-[9.68em] desk:w-[29.4em] desk:text-[1.4062em] desk:leading-[1.4em]">
                  {c.copy}
                </p>
                {c.dark ? (
                  <ToolsMarquee />
                ) : (
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="absolute bottom-0 left-5 h-auto w-[calc(100%-2.5rem)] object-cover desk:left-[3.31em] desk:top-[15.5em] desk:bottom-auto desk:w-[52.5em]"
                  />
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Approach() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <ApproachScene /> : <ApproachStatic />
}
