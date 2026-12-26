import { useState } from 'react'
import { pricingGroups } from '../../../data/pricing'
import Reveal from '../../ui/Reveal'

function Group({ group }) {
  const [tab, setTab] = useState(0)
  const plan = group.plans[tab]
  return (
    <div className="flex flex-col border border-line bg-white p-6 desk:p-[2.5em]">
      <h3 className="m-0 font-editorial text-[34px] font-extralight leading-10 desk:text-[2.375em] desk:leading-[1.1em]">
        <span className="t">{group.label}</span>
      </h3>
      <p className="t m-0 mt-4 min-h-[3.2em] text-base font-light leading-6 text-charcoal/70">{group.blurb}</p>
      <div role="tablist" className="mt-6 inline-flex w-fit gap-1 rounded-full bg-page p-1">
        {group.plans.map((p, i) => (
          <button
            key={p.tab}
            role="tab"
            aria-selected={tab === i}
            type="button"
            onClick={() => setTab(i)}
            className={`flex items-center gap-2 rounded-full border-0 px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${tab === i ? 'bg-ink text-white' : 'bg-transparent text-charcoal hover:bg-line'}`}
          >
            {p.tab}
            {p.badge && tab !== i && <span className="text-[10px] uppercase text-charcoal/50">{p.badge}</span>}
          </button>
        ))}
      </div>
      <ul className="m-0 mt-8 flex flex-1 list-none flex-col gap-3 p-0">
        {plan.features.map((f) => (
          <li key={f} className="t flex gap-3 text-base font-light leading-6">
            <span aria-hidden="true">→</span>
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex items-end justify-between gap-4 border-t border-line pt-6">
        <p className="m-0 flex items-baseline gap-2">
          {plan.from && <span className="t text-sm text-charcoal/60">from</span>}
          <span className="t font-editorial text-[44px] font-extralight leading-none">{plan.price}</span>
          <span className="t text-sm text-charcoal/60">{group.unit}</span>
        </p>
        <a
          href="#brief"
          className="roll rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-slate"
        >
          <span className="roll-t t">{plan.cta}</span>
        </a>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative z-[6] bg-page text-charcoal shadow-[0_-40px_100px_rgba(0,0,0,.14)] desk:-mt-[max(46em,calc(100vh-3.5em))]">
      <div className="mx-auto px-5 md:px-10 py-16 desk:px-[5em] desk:py-[7em]">
        <p className="t m-0 font-label text-sm uppercase">[ Pricing ]</p>
        <h2 className="m-0 mt-6 font-display text-[1.875rem] font-semibold uppercase leading-[1.2] tracking-[0.02em] [font-stretch:125%] desk:text-[2.25em]">
          <span className="t">Priced up front.</span>
        </h2>
        <p className="t m-0 mt-5 max-w-[34em] text-base font-light leading-[26px] text-charcoal/70 desk:text-[1.1875em] desk:leading-[1.6em]">
          Two simple ways to start, with a fixed price and no hidden fees. You can stop when a stage ends.
        </p>
        <a href="#faq" className="t mt-4 inline-block border-b border-charcoal pb-0.5 text-sm font-medium">
          How we price, and why it is safer
        </a>
        <Reveal className="mt-12 grid gap-6 desk:grid-cols-2 desk:gap-[1.5em]">
          {pricingGroups.map((g) => (
            <Group key={g.label} group={g} />
          ))}
        </Reveal>
        <p className="t m-0 mt-8 max-w-[44em] text-sm font-light leading-6 text-charcoal/70">
          Every project gets a fixed quote after a 30-minute call, with no obligation. Larger or regulated projects are
          scoped together:{' '}
          <a href="#brief" className="underline">
            send us a brief
          </a>
          .
        </p>
      </div>
    </section>
  )
}
