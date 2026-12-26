import Reveal from '../../ui/Reveal'

export default function CtaBanner() {
  return (
    <section className="relative z-[3] flex min-h-[40em] items-center justify-center overflow-hidden bg-ink px-5 py-24 text-white desk:min-h-[calc(100vh-3.5em)]">
      <img
        src="/assets/land/index-15.7e8e54ca.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 w-full object-cover opacity-90"
      />
      <Reveal className="relative z-[1] flex flex-col items-center gap-10 text-center desk:gap-[3em]">
        <h2 className="m-0 font-editorial text-[44px] font-extralight leading-[1.05] desk:text-[5em]">
          <span className="t block">Less guessing. More building.</span>
          <span className="t block text-white/60">Starting with your brief.</span>
        </h2>
        <a
          href="#brief"
          className="roll flex h-16 items-center justify-center gap-1 rounded-full bg-white px-6 text-base font-medium leading-6 text-charcoal transition-colors duration-200 hover:bg-line"
        >
          <span className="roll-t t">Send a brief</span>
          <img src="/assets/header/hero-arrow.svg" alt="" width="16" height="16" className="size-4" />
        </a>
      </Reveal>
    </section>
  )
}
