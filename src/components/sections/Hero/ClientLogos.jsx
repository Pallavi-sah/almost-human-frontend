import Reveal from '../../ui/Reveal'
import { clientLogos } from '../../../data/hero'

export default function ClientLogos() {
  return (
    <Reveal
      variant="fade"
      delay={0.7}
      className="order-5 mt-12 flex flex-col items-start gap-3.5 desk:absolute desk:bottom-[5.25em] desk:left-[calc(50%-1.5em)] desk:z-[4] desk:mt-0 desk:flex-row desk:items-center desk:gap-[0.75em]"
    >
      <p className="t m-0 flex-none whitespace-nowrap text-sm leading-7 text-white/[.48] desk:text-[0.875em]">
        Founders built for
      </p>
      <img
        src="/assets/hero2/logos.png"
        alt="Apple, IKEA, T-Mobile, Allegro Pay, Play, Polpharma"
        width="575"
        height="32"
        className="hidden h-[2em] w-[35.9375em] flex-none desk:block"
      />
      <ul className="m-0 grid w-full max-w-[420px] list-none grid-cols-[repeat(3,auto)] items-center justify-between gap-y-[22px] p-0 desk:hidden">
        {clientLogos.map((logo) => (
          <li key={logo.name}>
            <img src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="block h-auto max-w-full" />
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
