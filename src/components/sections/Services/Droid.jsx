import { useEffect, useRef } from 'react'

// each face is a list of "column row" pixels on a 6 x 2 grid
const FACES = {
  smile: '00 50 11 21 31 41',
  flat: '11 21 31 41',
  wide: '00 10 40 50 11 21 31 41',
  grin: '00 50 01 11 21 31 41 51',
  o: '20 30 21 31',
  dot: '21 31',
  angry: '10 20 30 40 01 51',
  sad: '20 30 11 41',
  smirk: '01 11 21 31 40 50',
  wavy: '00 20 40 11 31 51',
  laugh: '00 10 20 30 40 50 11 21 31 41',
  hmm: '01 11 21 31 41 51',
  tiny: '20 30',
}

// [face, how long it stays (ms)]
const SEQ = [
  ['smile', 1500], ['flat', 110], ['smile', 900], ['wide', 700], ['grin', 650], ['laugh', 600], ['smile', 500],
  ['flat', 110], ['o', 800], ['dot', 500], ['o', 600], ['flat', 120], ['smirk', 900], ['smile', 600],
  ['angry', 900], ['flat', 110], ['angry', 600], ['hmm', 700], ['sad', 1000], ['tiny', 500], ['flat', 120],
  ['smile', 700], ['wavy', 800], ['hmm', 500], ['wavy', 500], ['flat', 110], ['grin', 600], ['smile', 1100],
  ['flat', 100], ['smile', 100], ['flat', 100], ['wide', 800], ['o', 700], ['smirk', 700], ['sad', 700], ['smile', 1200],
]

const CELLS = Array.from({ length: 12 }, (_, i) => `${i % 6}${Math.floor(i / 6)}`)

/** The little pixel android on the flipped card: a 6 x 2 grid that loops through faces. */
export default function Droid() {
  const ref = useRef(null)

  useEffect(() => {
    const cells = [...ref.current.children]
    const show = (name) => {
      const on = FACES[name].split(' ')
      cells.forEach((c, i) => c.classList.toggle('opacity-100', on.includes(CELLS[i])))
    }
    show('smile')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let si = 0
    let timer = 0
    const next = () => {
      const [face, ms] = SEQ[si]
      show(face)
      si = (si + 1) % SEQ.length
      timer = setTimeout(next, ms)
    }
    next()
    return () => clearTimeout(timer)
  }, [])

  return (
    <span
      ref={ref}
      role="img"
      aria-label="Our little android, making faces"
      className="absolute bottom-[3.5em] left-[3em] grid h-[0.875em] w-[2.625em] grid-cols-[repeat(6,0.4375em)] grid-rows-[repeat(2,0.4375em)]"
    >
      {CELLS.map((c) => (
        <i key={c} className="block bg-ink opacity-0 transition-opacity duration-[60ms] ease-linear" />
      ))}
    </span>
  )
}
