import Reveal from '../../ui/Reveal'
import { paths } from '../../../data/approach'
import PathsBoard from './PathsBoard'
import useMediaQuery from '../../../hooks/useMediaQuery'

// small preview cards floating around the headline, in 1440-wide design pixels
const minis = [
  { label: 'Product', x: 216, y: -16, img: '/assets/tw/bpv01.jpg' },
  { label: 'App store', x: 1072, y: -16, badges: true },
  { label: 'Website & branding', x: -12, y: 344, img: '/assets/tw/scene2.jpg' },
  { label: 'Payments', x: 384, y: 816, img: '/assets/tw/bpv05.jpg' },
  { label: 'Growth', x: 984, y: 816, growth: true },
]
const dots = [
  [715, 252],
  [367, 397],
  [1061, 397],
]
const px = (v) => `${v / 16}em`

function Mini({ label, x, y, img, badges, growth }) {
  return (
    <div
      className="absolute h-[12em] w-[9.5em] overflow-hidden rounded-2xl bg-[#0a0a0a]"
      style={{ left: px(x), top: px(y) }}
    >
      <div className="absolute left-2 top-2 box-border h-[9.5em] w-[8.5em] overflow-hidden rounded-xl border border-slate bg-white">
        {img && <img src={img} alt="" loading="lazy" className="size-full object-cover" />}
        {badges && (
          <div className="absolute left-[0.8125em] top-1/2 flex w-[6.75em] -translate-y-1/2 flex-col gap-4">
            <img src="/assets/tw/appstore.svg" alt="" width="108" height="32" />
            <img src="/assets/tw/gplay.svg" alt="" width="108" height="32" />
          </div>
        )}
        {growth && (
          <div className="text-center text-charcoal">
            <p className="m-0 text-xs leading-8">MRR ↑ 18%</p>
            <p className="m-0 -mt-2 text-xl font-semibold leading-8">€148,920</p>
            <img src="/assets/tw/chartfill.svg" alt="" className="absolute left-2 top-[55px] h-14 w-[119px]" />
            <img src="/assets/tw/chart.svg" alt="" className="absolute left-2 top-[55px] h-14 w-[119px]" />
            <p className="absolute inset-x-0 top-[116px] m-0 text-xs leading-8 text-slate/70">1,240 active users</p>
          </div>
        )}
      </div>
      <div className="t absolute inset-x-0 top-[10em] flex h-8 items-center justify-center whitespace-nowrap text-[0.875em] leading-8 text-white">
        {label}
      </div>
    </div>
  )
}

function PathsStatic() {
  return (
    <section id="work" className="relative z-[2] overflow-hidden bg-ink text-white">
      <div className="relative mx-auto flex flex-col gap-4 px-5 py-16 desk:block desk:h-[72em] desk:w-[90em] desk:p-0 desk:pt-[2em]">
        <div className="relative hidden desk:block" aria-hidden="true">
          {minis.map((m) => (
            <Mini key={m.label} {...m} />
          ))}
          {dots.map(([x, y]) => (
            <i
              key={x}
              className="absolute z-[4] size-3 rounded-full border border-white bg-[#34a7ff]"
              style={{ left: px(x), top: px(y) }}
            />
          ))}
        </div>

        <h2 className="m-0 text-left font-editorial text-[42px] font-extralight leading-[46px] desk:absolute desk:inset-x-0 desk:top-[10.3125em] desk:z-[3] desk:text-center desk:text-[4em] desk:leading-[1em]">
          <span className="t">Two ways to build with us.</span>
        </h2>

        <div className="flex flex-col gap-4 pt-8 desk:absolute desk:left-[7.0625em] desk:top-[27.1875em] desk:z-[2] desk:w-[75.875em] desk:flex-row desk:gap-[10.875em] desk:p-0">
          {paths.map((p, i) => (
            <Reveal
              key={p.title}
              delay={0.35 + i * 0.15}
              className="box-border flex flex-col items-center gap-[57px] bg-white px-6 pb-8 pt-9 text-center text-charcoal desk:w-[32.5em] desk:gap-[3.5625em] desk:px-[2.5em] desk:pb-[2.5em] desk:pt-[3em]"
            >
              <h3 className="t m-0 whitespace-normal font-editorial text-4xl font-extralight leading-[38px] desk:whitespace-nowrap desk:text-[3em] desk:leading-[0.5833em]">
                {p.title}
              </h3>
              <p className="t m-0 text-xl font-light leading-8">{p.copy}</p>
              <a
                href={p.href}
                className="roll group flex h-12 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-4 text-base font-medium leading-6 text-white transition-colors duration-[250ms] hover:bg-slate"
              >
                <span className="roll-t t">Learn more</span>
                <img src="/assets/tw/arrow.svg" alt="" width="16" height="16" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Paths() {
  const isDesktop = useMediaQuery('(min-width: 73.8125rem)')
  return isDesktop ? <PathsBoard /> : <PathsStatic />
}
