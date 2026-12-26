import Reveal from '../../ui/Reveal'
import AboutScene from './AboutScene'
import { cities, team } from '../../../data/about'
import Adaptive from '../../ui/Adaptive'
import TeamMember from './TeamMember'

function AboutStatic() {
  return (
    <section id="about" className="relative z-[5] overflow-hidden bg-white text-charcoal">
      <div className="px-5 pb-20 pt-16 md:px-10">
        <div>
          <h2 className="m-0 font-editorial text-[44px] font-extralight leading-[1.1]">
            <span className="t block">Small core team.</span>
            <span className="t block">Senior network.</span>
          </h2>
          <div className="mt-8">
            <p className="t m-0 text-base font-light leading-7">
              Almost Human is two co-founders, plus a cooperative of senior specialists we’ve worked with for years. For
              every project we bring in exactly the people it needs, and every one of them is senior and hands-on. We
              work worldwide.
            </p>
            <div className="mt-10 flex flex-col gap-8">
              {team.map((member) => (
                <TeamMember key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>

        <Reveal className="relative mx-auto mt-14 flex flex-wrap justify-center gap-2">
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
  return <Adaptive Desktop={AboutScene} Mobile={AboutStatic} />
}
