import Reveal from '../../ui/Reveal'
import Adaptive from '../../ui/Adaptive'
import ApproachScene from './ApproachScene'
import ToolsMarquee from './ToolsMarquee'
import { approachCards } from '../../../data/approach'

/** Phone and tablet version: the four cards simply stack, no pinned scene. */
function ApproachStatic() {
  return (
    <section id="approach" className="relative z-[3] bg-ink px-5 py-16 text-white md:px-10">
      <h2 className="m-0 font-display text-[1.875rem] font-semibold uppercase leading-[1.1] tracking-[0.02em] [font-stretch:125%]">
        <span className="t">Our approach</span>
      </h2>
      <div className="mt-10 flex flex-col gap-5">
        {approachCards.map((card) => (
          <Reveal
            key={card.title}
            variant="fade"
            className={`relative h-[26rem] overflow-hidden shadow-[0_4.5px_27px_rgba(57,67,76,.16)] ${card.dark ? 'border border-slate bg-ink' : 'bg-white text-charcoal'}`}
          >
            <h3 className="t absolute left-5 top-8 m-0 max-w-[calc(100%-2.5rem)] font-text text-[26px] font-normal leading-8 tracking-[-0.02em]">
              {card.title}
            </h3>
            <p className="t absolute left-5 top-[88px] m-0 w-[calc(100%-2.5rem)] text-base font-light leading-6">{card.copy}</p>
            {card.dark ? (
              <ToolsMarquee className="bottom-6 [--tool:72px]" />
            ) : (
              <img src={card.image} alt="" loading="lazy" className="absolute bottom-0 left-5 h-auto w-[calc(100%-2.5rem)] object-cover" />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Approach() {
  return <Adaptive Desktop={ApproachScene} Mobile={ApproachStatic} />
}
