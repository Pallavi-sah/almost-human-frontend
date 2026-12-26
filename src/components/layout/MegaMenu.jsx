/** Full-width dropdown under the nav bar; a stacked dark list inside the mobile drawer. */
export default function MegaMenu({ id, open, columns, all }) {
  const cols = columns.length
  return (
    <div
      id={id}
      className={`${open ? 'block' : 'hidden'} bg-ink desk:absolute desk:inset-x-0 desk:top-[4.5em] desk:z-[29] desk:grid desk:items-start desk:bg-transparent desk:text-charcoal desk:invisible desk:block desk:opacity-0 desk:pointer-events-none desk:[clip-path:inset(0_0_100%_0)] desk:transition-[clip-path,opacity,visibility] desk:duration-[450ms,200ms,0s] desk:ease-out-soft desk:[transition-delay:0s,0s,0.45s] desk:group-hover/dd:visible desk:group-hover/dd:opacity-100 desk:group-hover/dd:pointer-events-auto desk:group-hover/dd:[clip-path:inset(0)] desk:group-hover/dd:[transition-delay:0s] desk:group-focus-within/dd:visible desk:group-focus-within/dd:opacity-100 desk:group-focus-within/dd:pointer-events-auto desk:group-focus-within/dd:[clip-path:inset(0)] desk:group-focus-within/dd:[transition-delay:0s]`}
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {all && (
        <a
          href={all.href}
          className="flex h-14 items-center border-b border-slate bg-[#2a2a2a] px-5 text-[1.0625rem] font-medium text-white desk:hidden"
        >
          {all.label}
        </a>
      )}
      {columns.map((col, i) => (
        <div
          key={col.heading ?? i}
          className="bg-ink desk:border-b desk:border-r desk:border-line desk:bg-white desk:last:border-r-0"
        >
          {col.heading && (
            <p className="m-0 flex h-11 items-center border-y border-slate bg-[#2a2a2a] px-5 md:px-10 text-[0.6875rem] font-medium uppercase leading-4 tracking-[0.06em] text-white/50 desk:h-[3.5em] desk:border-x-0 desk:border-t-0 desk:border-line desk:bg-transparent desk:px-[2.5em] desk:text-[0.75em] desk:tracking-[0.02em] desk:text-charcoal/50">
              {col.heading}
            </p>
          )}
          {col.links.map((label) => (
            <a
              key={label}
              href="#"
              className="flex h-14 items-center border-b border-slate px-5 md:px-10 text-base text-white desk:h-[4.5em] desk:border-line desk:px-[2.5em] desk:text-[1em] desk:text-charcoal desk:last:border-b-0 desk:hover:underline desk:hover:decoration-1 desk:hover:underline-offset-[6px]"
            >
              {label}
            </a>
          ))}
        </div>
      ))}
    </div>
  )
}
