import Reveal from '../../ui/Reveal'
import Adaptive from '../../ui/Adaptive'
import PathsBoard from './PathsBoard'
import PathCard from './PathCard'
import { paths } from '../../../data/approach'

/** Phone and tablet version: the headline and the two cards stacked. */
function PathsStatic() {
  return (
    <section id="work" className="relative z-[2] overflow-hidden bg-ink px-5 py-16 text-white md:px-10">
      <h2 className="m-0 font-editorial text-[42px] font-extralight leading-[46px]">
        <span className="t">Two ways to build with us.</span>
      </h2>
      <div className="mt-10 flex flex-col gap-4">
        {paths.map((path, i) => (
          <Reveal key={path.title} delay={0.35 + i * 0.15}>
            <PathCard path={path} className="gap-[57px] px-6 pb-8 pt-9" titleClassName="text-4xl leading-[38px]" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Paths() {
  return <Adaptive Desktop={PathsBoard} Mobile={PathsStatic} />
}
