import { useEffect, useRef, useState } from 'react'
import HeroShowcase from './HeroShowcase'
import HeroStats from './HeroStats'
import ClientLogos from './ClientLogos'
import Button from '../../ui/Button'
import LiveDot from '../../ui/LiveDot'
import Reveal from '../../ui/Reveal'
import useIsDesktop from '../../../hooks/useIsDesktop'
import { CALL_URL } from '../../../data/nav'

const TITLE = 'Ship fast. Stay human.'

export default function Hero() {
  const heroRef = useRef(null)
  const isDesktop = useIsDesktop()
  const [titleIn, setTitleIn] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setTitleIn(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <header
      ref={heroRef}
      id="top"
      className="relative flex flex-col overflow-hidden bg-ink px-5 md:px-10 pb-10 pt-7 text-white desk:sticky desk:top-[3.5em] desk:z-0 desk:block desk:h-[max(53.5em,calc(100vh-3.5em))] desk:p-0 desk:origin-top desk:[transform:translateY(calc(var(--par,0)*-4em))_scale(calc(1-var(--par,0)*0.07))] desk:will-change-transform"
    >
      <h1 className="order-1 mt-10 text-left font-display text-[1.875rem] font-semibold [font-stretch:125%] uppercase leading-[1.2] tracking-[0.03em] text-[#d9d9d9] desk:pointer-events-none desk:absolute desk:inset-x-[0.7143em] desk:top-[1.6786em] desk:z-[3] desk:m-0 desk:text-center desk:text-[3.5em] desk:leading-[1em] desk:tracking-[0.04em]">
        <span className="-my-[0.3em] block overflow-hidden py-[0.3em]">
          <span
            className={`t block transition-transform duration-[1300ms] ease-out-soft motion-reduce:transition-none desk:whitespace-nowrap ${titleIn ? 'translate-y-0' : 'translate-y-[calc(100%+0.4em)]'}`}
          >
            {TITLE}
          </span>
        </span>
      </h1>

      <HeroShowcase heroRef={heroRef} mobile={!isDesktop} />

      <div className="order-3 mt-2 flex flex-col gap-7 desk:absolute desk:left-[5em] desk:top-[35.875em] desk:z-[4] desk:mt-0 desk:w-[27.5em] desk:gap-[2.25em]">
        <Reveal
          as="p"
          delay={0.1}
          className="t m-0 mt-2 text-base leading-[26px] text-white/60 desk:mt-0 desk:text-[1.125em] desk:leading-[1.5556em] desk:text-white"
        >
          A senior product studio for founders and growing companies. Business strategy, design and AI-native engineering
          in one team, with every stage priced before we start and every line of code owned by you.
        </Reveal>
        <Reveal delay={0.25} className="flex flex-col items-stretch gap-[18px] desk:items-start desk:gap-[1em]">
          <div className="flex w-full flex-wrap items-center gap-3 desk:w-auto desk:gap-[1em]">
            <Button
              size="hero"
              variant="light"
              href={CALL_URL}
              target="_blank"
              rel="noopener"
              lead={<LiveDot />}
              icon="/assets/hero2/arrow-dark.svg"
              className="h-[60px] px-7 [--pill-gap:0.625em] desk:h-[4em] desk:px-[1.5em] desk:pl-[1em]"
            >
              Book a free 30-min call
            </Button>
            <Button size="hero" variant="light" href="#brief" className="h-[60px] px-7 desk:h-[4em] desk:px-[1.5em]">
              Send a brief
            </Button>
          </div>
          <a
            href="#match"
            className="group/match mt-2 inline-flex items-center gap-1 self-start border-b border-white pb-0.5 text-sm leading-8 desk:mt-0 desk:text-[0.875em]"
          >
            <span className="t">Not sure yet? Find out if we are a match</span>
            <img
              src="/assets/hero2/arrow-white.svg"
              alt=""
              width="16"
              height="16"
              className="size-4 transition-transform duration-300 ease-out-soft group-hover/match:translate-x-1"
            />
          </a>
        </Reveal>
      </div>

      <HeroStats />
      <ClientLogos />
      <div className="pointer-events-none absolute inset-0 z-[5] hidden bg-black opacity-[calc(var(--par,0)*0.5)] desk:block" />
    </header>
  )
}
