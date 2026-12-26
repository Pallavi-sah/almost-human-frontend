import Reveal from '../ui/Reveal'

const rowOne = [
  ['Services', '#services'],
  ['Solutions', '#approach-lifecycle'],
  ['Industries', '#work'],
  ['Approach', '#approach'],
  ['About', '#about'],
]

const cell =
  'flex h-14 items-center justify-center gap-2 box-border border-r border-slate px-6 text-base font-light leading-6 text-white whitespace-nowrap transition-colors duration-200'
const link = `${cell} hover:bg-white hover:text-charcoal [&:hover_img]:invert`

export default function Footer() {
  return (
    <footer id="contact" className="relative z-[8] flex flex-col overflow-hidden border-t border-slate bg-ink text-white shadow-[0_-40px_100px_rgba(0,0,0,.35)] desk:h-[max(46em,calc(100vh-3.5em))] desk:-mt-[max(46em,calc(100vh-3.5em))]">
      <div className="flex flex-col items-start gap-6 px-5 md:px-10 pt-12 desk:flex-row desk:items-start desk:justify-between desk:px-[2.5em] desk:pt-[4em]">
        <Reveal as="img" src="/assets/footer/logo.svg" alt="Almost Human" width="132.878" height="40" className="h-10 w-[132.878px]" />
        <p className="m-0 font-editorial text-[34px] font-extralight leading-[1.1] desk:whitespace-nowrap desk:text-[3.1156em] desk:leading-[1.111em]">
          <span className="t">Ship fast. Stay human.</span>
        </p>
      </div>

      <div className="mt-16 border-t border-slate desk:mt-auto">
        <Reveal delay={0.15} className="grid grid-cols-2 border-b border-slate desk:flex">
          {rowOne.map(([label, href]) => (
            <a key={label} href={href} className={`${link} desk:flex-[0_0_20%]`}>
              <span className="t">{label}</span>
            </a>
          ))}
        </Reveal>
        <Reveal delay={0.25} className="grid grid-cols-2 border-b border-slate desk:flex">
          <a href="#brief" className={`${link} desk:flex-[0_0_20%]`}>
            <span className="t">Send a brief</span>
          </a>
          <a href="#brief" className={`${link} desk:flex-[0_0_20%]`}>
            <span className="t">Contact</span>
          </a>
          <a href="#match" className={`${link} desk:flex-[0_0_20%]`}>
            <span className="t">Are we a match?</span>
          </a>
          <a href="https://www.linkedin.com/company/almost-human-tech/home" target="_blank" rel="noopener" className={`${link} desk:flex-[0_0_20%]`}>
            <span className="t">LinkedIn</span>
            <img src="/assets/footer/arrow.svg" alt="" width="16" height="16" className="size-4 transition-[filter] duration-200" />
          </a>
          <a href="mailto:office@almosthuman.tech" className={`${cell} border-r-0 hover:bg-white hover:text-charcoal desk:flex-[0_0_20%]`}>
            <span className="t">office@almosthuman.tech</span>
          </a>
        </Reveal>
      </div>

      <Reveal variant="fade" delay={0.35} className="h-48 overflow-hidden desk:h-[18em]">
        <img src="/assets/land/index-16.f3b49146.svg" alt="" className="size-full object-cover" />
      </Reveal>

      <div className="flex flex-col items-start justify-between gap-3 px-5 md:px-10 py-6 text-xs font-light leading-4 desk:h-16 desk:flex-row desk:items-center desk:px-[2.5em] desk:py-0">
        <span>Copyright Almost Human 2026</span>
        <span className="flex gap-14">
          <a href="#" className="transition-opacity duration-200 hover:opacity-60">Terms &amp; conditions</a>
          <a href="#" className="transition-opacity duration-200 hover:opacity-60">Privacy policy</a>
        </span>
      </div>
    </footer>
  )
}
