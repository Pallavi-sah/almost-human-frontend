import Reveal from '../../ui/Reveal'
import { heroStats } from '../../../data/hero'

export default function HeroStats() {
  return (
    <ul className="order-4 m-0 mt-12 grid list-none grid-cols-2 gap-x-4 gap-y-7 p-0 desk:absolute desk:left-[calc(50%-1.5em)] desk:top-[38.875em] desk:z-[4] desk:mt-0 desk:flex desk:gap-[3.5em] desk:whitespace-nowrap">
      {heroStats.map((stat, i) => (
        <Reveal as="li" key={stat.label} delay={0.35 + i * 0.08}>
          <b className="t block font-label text-[1.75rem] font-normal leading-7 desk:text-[2em]">{stat.value}</b>
          <span className="t mt-2.5 block text-[0.8125rem] leading-[18px] text-white/60 desk:mt-[1.0625em] desk:text-[1em] desk:leading-8 desk:text-white">
            {stat.label}
          </span>
        </Reveal>
      ))}
    </ul>
  )
}
