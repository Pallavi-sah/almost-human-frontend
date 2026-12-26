import Reveal from '../../ui/Reveal'
import Button from '../../ui/Button'

export function CtaBannerStatic() {
  return (
    <section className="relative z-[3] flex min-h-[40em] items-center justify-center overflow-hidden bg-ink px-5 py-24 text-white">
      <img
        src="/assets/land/index-15.7e8e54ca.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 w-full object-cover opacity-90"
      />
      <Reveal className="relative z-[1] flex flex-col items-center gap-10 text-center">
        <h2 className="m-0 font-editorial text-[44px] font-extralight leading-[1.05]">
          <span className="t block">Less guessing. More building.</span>
          <span className="t block text-white/60">Starting with your brief.</span>
        </h2>
        <Button size="xl" variant="light" href="#brief" icon="/assets/header/hero-arrow.svg">Send a brief</Button>
      </Reveal>
    </section>
  )
}
