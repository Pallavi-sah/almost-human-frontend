import Droid from './Droid'

/** The tilted white card with the studio's one-paragraph pitch; hovering straightens it. */
export default function FlipCard({ className = '', style, ref }) {
  return (
    <div ref={ref} className={className} style={style}>
      <div className="relative size-full rotate-[4.79deg] cursor-default bg-white px-[3em] py-[3.5em] text-charcoal shadow-[0_30px_80px_rgba(0,0,0,.35)] transition-[rotate,box-shadow] duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)] hover:rotate-0 hover:shadow-[0_40px_100px_rgba(0,0,0,.45)]">
        <h2 className="m-0 w-[6em] font-editorial text-[4em] font-extralight leading-[0.9375em]">
          Almost-human-made software.
        </h2>
        <p className="t m-0 mt-[2.9583em] w-[16em] text-[1.5em] leading-8 text-charcoal">
          Made by two founders, a cooperative of senior specialists, and some very fast machines. The machines write
          the routine code. The humans decide what’s worth writing, what to cut and when to stop. That’s the “almost”
          in Almost Human.
        </p>
        <Droid />
      </div>
    </div>
  )
}
