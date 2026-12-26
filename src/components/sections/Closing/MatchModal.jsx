import { useEffect, useState } from 'react'
import { echoes, pickResult, questions, results } from '../../../data/match'

const blank = () => ({ step: 0, a: {}, pains: [], what: '', who: '', stuck: '', dream: '', name: '', email: '' })
const CALL = 'https://cal.com/magda-nadolna/30min'
const opt =
  'flex w-full items-center justify-between gap-4 border border-line bg-white px-5 py-4 text-left text-base transition-colors duration-200 hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white'
const btn =
  'flex h-14 items-center gap-2 rounded-full border-0 bg-ink px-6 text-base font-medium text-white transition-colors hover:bg-slate disabled:cursor-not-allowed disabled:opacity-30'
const input = 'border-0 border-b border-charcoal/40 bg-transparent px-1 font-light outline-none focus:border-ink'

function Field({ s, set, k, ph }) {
  return (
    <input
      value={s[k]}
      onChange={(e) => set({ [k]: e.target.value })}
      placeholder={ph}
      aria-label={ph}
      className={input}
      style={{ width: `calc(${(ph.length * 0.5).toFixed(1)}em + 34px)` }}
    />
  )
}

/** Full-screen "Are we a match?" quiz: seven questions, a short wait, then one honest answer. Opens from any #match link. */
export default function MatchModal() {
  const [open, setOpen] = useState(false)
  const [s, setS] = useState(blank)

  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest('a[href="#match"]')) return
      e.preventDefault()
      setS(blank())
      setOpen(true)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  // after the last question: a short "reading between the lines" pause, then the result
  useEffect(() => {
    if (s.step !== 8) return undefined
    const t = setTimeout(() => setS((p) => ({ ...p, step: 9 })), 1800)
    return () => clearTimeout(t)
  }, [s.step])

  const set = (p) => setS((prev) => ({ ...prev, ...p }))
  const q = s.step >= 1 && s.step <= 7 ? questions[s.step - 1] : null
  const progress = s.step >= 8 ? 7 : s.step

  const pickOne = (id) => {
    const at = s.step
    set({ a: { ...s.a, [q.id]: id } })
    setTimeout(() => setS((p) => (p.step === at ? { ...p, step: at + 1 } : p)), 650)
  }
  const pickMany = (id) => {
    const has = s.pains.includes(id)
    if (!has && s.pains.length >= 3) return
    set({ pains: has ? s.pains.filter((x) => x !== id) : [...s.pains, id] })
  }
  const blocked = q && (q.type === 'text' ? !s.what.trim() || !s.stuck.trim() : q.type === 'multi' ? !s.pains.length : !s.a[q.id])
  const openBrief = () => {
    setOpen(false)
    document.dispatchEvent(new CustomEvent('open-brief'))
  }

  let body = null
  if (s.step === 0) {
    body = (
      <>
        <p className="t m-0 font-label text-sm uppercase">[ Match quiz · 7 questions · 2 minutes ]</p>
        <h2 className="m-0 mt-6 font-editorial text-[44px] font-extralight leading-[1.05] desk:text-[4.5rem]">Are we a good match?</h2>
        <p className="t m-0 mt-6 max-w-[34em] text-lg font-light leading-7">
          Seven questions. Two minutes. Zero sales pitch. Tell us what’s hard right now, and we’ll tell you honestly where we’d start, even if the answer is “not with us, not yet”.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <button type="button" className={btn} onClick={() => set({ step: 1 })}>Let’s find out →</button>
          <span className="text-sm font-light text-charcoal/60">No email needed to see your result.</span>
        </div>
      </>
    )
  } else if (q) {
    const multi = q.type === 'multi'
    const chosen = s.a[q.id]
    const pick = !multi && q.type !== 'text' && q.options.find((o) => o[0] === chosen)
    const react = pick ? pick[2] : multi && s.pains.length === 3 ? 'Three it is. That’s a lot of nights. Let’s fix that.' : ''
    body = (
      <>
        <p className="t m-0 font-label text-sm uppercase">{q.kicker}</p>
        <h2 className="m-0 mt-5 font-editorial text-[36px] font-extralight leading-[1.1] desk:text-[3.25rem]">{q.title}</h2>
        <p className="t m-0 mt-4 text-base font-light text-charcoal/70">{q.sub}</p>
        {q.type === 'text' ? (
          <div className="mt-8">
            <p className="m-0 text-xl font-light leading-[2.6] desk:text-2xl">
              We’re building <Field s={s} set={set} k="what" ph="a tool that…" /> for <Field s={s} set={set} k="who" ph="busy clinic managers" />. Right now we’re stuck on <Field s={s} set={set} k="stuck" ph="what to build first" />. If this works, <Field s={s} set={set} k="dream" ph="we raise our seed round" />.
            </p>
            <div className="mt-6 grid gap-4 desk:grid-cols-2">
              <label className="text-sm"><b>First name</b> (so we can be polite)<input value={s.name} onChange={(e) => set({ name: e.target.value })} placeholder="Ada" className={`${input} mt-2 block w-full py-2`} /></label>
              <label className="text-sm"><b>Email</b> (optional, for a human reply)<input type="email" value={s.email} onChange={(e) => set({ email: e.target.value })} placeholder="ada@company.com" className={`${input} mt-2 block w-full py-2`} /></label>
            </div>
          </div>
        ) : (
          <div className={`mt-8 grid gap-2 ${q.options.length > 5 ? 'desk:grid-cols-2' : ''}`} role="group" aria-label={q.title}>
            {q.options.map((o, i) => {
              const on = multi ? s.pains.includes(o[0]) : chosen === o[0]
              return (
                <button
                  key={o[0]}
                  type="button"
                  aria-pressed={on}
                  disabled={multi && !on && s.pains.length >= 3}
                  onClick={() => (multi ? pickMany(o[0]) : pickOne(o[0]))}
                  className={opt}
                >
                  <span className="flex items-center gap-4"><span className="font-label text-xs opacity-50">{i + 1}</span><span className="t">{o[1]}</span></span>
                  <span className={`grid size-5 place-items-center border border-current text-xs ${multi ? '' : 'rounded-full'}`}>{on ? '✓' : ''}</span>
                </button>
              )
            })}
          </div>
        )}
        <p className="t m-0 mt-4 min-h-6 text-sm font-light text-charcoal/70">{react}</p>
        {multi && <span className="text-xs text-charcoal/50">{s.pains.length} of 3 picked</span>}
        <div className="mt-8 flex items-center justify-between">
          <button type="button" onClick={() => set({ step: Math.max(0, s.step - 1) })} className="border-0 bg-transparent text-sm font-medium">← Back</button>
          {q.type !== 'single' && (
            <button type="button" disabled={blocked} className={btn} onClick={() => set({ step: s.step + 1 })}>
              {s.step === 7 ? 'Show my match' : 'Next'} →
            </button>
          )}
        </div>
      </>
    )
  } else if (s.step === 8) {
    body = (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <span className="size-4 animate-live-core rounded-full bg-[#34a7ff]" />
        <b className="font-editorial text-4xl font-extralight">Reading between the lines</b>
        <p className="t m-0 text-base font-light text-charcoal/70">Consulting our method. And, honestly, our gut.</p>
      </div>
    )
  } else {
    const r = results[pickResult(s)]
    const nm = s.name.trim()
    const head = nm ? `${nm.charAt(0).toUpperCase() + nm.slice(1)}, ${r.head.charAt(0).toLowerCase() + r.head.slice(1)}` : r.head
    const lab = {}
    questions[1].options.forEach((o) => { lab[o[0]] = o[1] })
    const book = /^Book/.test(r.p)
    const brief = s.what.trim()
      ? `“Building ${s.what.trim()}${s.who.trim() ? ` for ${s.who.trim()}` : ''}, stuck on ${s.stuck.trim() || 'something'}.${s.dream.trim() ? ` If it works: ${s.dream.trim()}.` : ''}”`
      : ''
    body = (
      <>
        <p className="t m-0 font-label text-sm uppercase">Your match · {r.chem}</p>
        <h2 className="m-0 mt-5 font-editorial text-[40px] font-extralight leading-[1.05] desk:text-[4rem]">{head}</h2>
        <p className="t m-0 mt-5 max-w-[36em] text-lg font-light leading-7">{r.sub}</p>
        <div className="mt-8 grid gap-4 desk:grid-cols-2">
          <div className="bg-ink p-6 text-white">
            <p className="t m-0 flex justify-between text-xs uppercase text-white/60"><small>Where we’d start</small><em className="not-italic">{r.meta}</em></p>
            <b className="t mt-4 block font-editorial text-3xl font-extralight">{r.door}</b>
            <p className="t m-0 mt-3 text-sm font-light text-white/80">{r.desc}</p>
          </div>
          <div className="border border-line bg-white p-6">
            <small className="t text-xs uppercase text-charcoal/50">You told us. We heard.</small>
            {s.pains.map((p) => (
              <div key={p} className="mt-3 text-sm"><span className="t block font-light text-charcoal/70">“{lab[p]}”</span><b className="t block font-medium">{echoes[p]}</b></div>
            ))}
          </div>
        </div>
        {brief && <p className="t m-0 mt-6 text-sm font-light"><span>Your brief:</span> <strong className="font-medium">{brief}</strong> <em className="not-italic text-charcoal/60">Bring it to the call. We already have questions.</em></p>}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={book ? CALL : '#contact'} target={book ? '_blank' : undefined} rel="noopener" onClick={() => setOpen(false)} className={btn}>{r.p} →</a>
          {!book && <a href={CALL} target="_blank" rel="noopener" className="flex h-14 items-center rounded-full border border-line bg-white px-6 text-base font-medium hover:border-ink">{r.s}</a>}
          <button type="button" onClick={openBrief} className="h-14 rounded-full border border-line bg-white px-6 text-base font-medium hover:border-ink">Send a brief</button>
          <button type="button" onClick={() => setS(blank())} className="border-0 bg-transparent text-sm font-medium underline">Start again</button>
        </div>
      </>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Are we a good match?"
      aria-hidden={!open}
      className={`fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-page text-charcoal transition-opacity duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
    >
      <div className="flex items-center justify-between px-6 py-5 desk:px-10">
        <img src="/assets/header/nav-logo.svg" alt="AHA" width="49.746" height="12" className="invert" />
        <span className="font-label text-xs uppercase">{s.step >= 1 && s.step <= 7 ? `Question ${s.step} of 7` : ''}</span>
        <button type="button" onClick={() => setOpen(false)} className="border-0 bg-transparent text-sm font-medium">Close ×</button>
      </div>
      <div className="h-px bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={progress}>
        <i className="block h-full bg-ink transition-[width] duration-500" style={{ width: `${(progress / 7) * 100}%` }} />
      </div>
      <div className="mx-auto w-full max-w-[56rem] flex-1 px-6 py-12 desk:py-16">{body}</div>
    </div>
  )
}
