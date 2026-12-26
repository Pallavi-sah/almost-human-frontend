import Reveal from '../../ui/Reveal'
import AboutScene from './AboutScene'
import useMediaQuery from '../../../hooks/useMediaQuery'
import { cities, team } from '../../../data/about'

function AboutStatic() {
  return (
    <section id="about" className="relative z-[5] overflow-hidden bg-white text-charcoal">
      <div className="mx-auto px-5 pb-20 pt-16 desk:px-0 desk:pb-[7em] desk:pt-[9em]">
        <div className="desk:relative desk:mx-auto desk:h-[18em] desk:w-[90em]">
          <h2 className="m-0 font-editorial text-[44px] font-extralight leading-[1.1] desk:absolute desk:left-[calc(50%-40em)] desk:top-0 desk:whitespace-nowrap desk:text-[3.5em] desk:leading-[1.1429em]">
            <span className="t block">Small core team.</span>
            <span className="t block">Senior network.</span>
          </h2>
          <div className="mt-8 desk:absolute desk:left-[calc(50%-6.5625em)] desk:top-[0.6875em] desk:mt-0 desk:w-[37.5em]">
            <p className="t m-0 text-base font-light leading-7 desk:text-[1.25em]">
              Almost Human is two co-founders, plus a cooperative of senior specialists we’ve worked with for years. For
              every project we bring in exactly the people it needs, and every one of them is senior and hands-on. We
              work worldwide.
            </p>
            <div className="mt-10 flex flex-col gap-8 desk:mt-[2.5em] desk:flex-row desk:items-center desk:gap-[3.125em]">
              {team.map((p) => (
                <div key={p.name} className="flex items-center gap-8">
                  <span className="relative block size-16 flex-none overflow-hidden bg-line">
                    <img src={p.photo} alt={p.name} loading="lazy" className="size-full object-cover" />
                  </span>
                  <div className="flex flex-col gap-[18px] whitespace-nowrap text-ink">
                    <span className="t font-editorial text-2xl font-extralight leading-6">{p.name}</span>
                    <span className="flex items-start gap-6 text-sm">
                      <span className="t uppercase leading-6">{`[ ${p.role} ]`}</span>
                      <a href={p.href} target="_blank" rel="noopener" className="t underline leading-4 hover:opacity-60">
                        LinkedIn ↗︎
                      </a>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="relative mx-auto mt-14 flex flex-wrap justify-center gap-2 desk:mt-[3em] desk:max-w-[60em] desk:gap-[0.75em]">
          {cities.map(([c]) => (
            <span key={c} className="t bg-ink px-3 py-3 text-xs uppercase leading-3 text-white">
              {c}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function About() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <AboutScene /> : <AboutStatic />
}
