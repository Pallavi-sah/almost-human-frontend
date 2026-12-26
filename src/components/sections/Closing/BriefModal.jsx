import { useCallback, useState } from 'react'
import Button from '../../ui/Button'
import ModalShell from '../../ui/ModalShell'
import useAnchorTrigger from '../../../hooks/useAnchorTrigger'
import Eyebrow from '../../ui/Eyebrow'

const companyTypes = ['Startup', 'Scaleup', 'Small or medium business', 'Enterprise', 'Public institution or research']
const needs = ['Strategic design', 'Software development', 'Leadership & delivery', 'Business consulting', 'Not sure yet']

const chip =
  'cursor-pointer select-none rounded-full border border-line bg-white px-4 py-2.5 text-sm transition-colors duration-200 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white hover:border-charcoal'

function Chips({ type, name, values }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {values.map((v) => (
        <label key={v}>
          <input type={type} name={name} value={v} required={type === 'radio'} className="peer sr-only" />
          <span className={`block ${chip}`}>{v}</span>
        </label>
      ))}
    </div>
  )
}

const field =
  'mt-2 block w-full border border-line bg-white px-4 py-3.5 text-base font-light text-charcoal outline-none transition-colors focus:border-ink'

/** Full-screen "Send a brief" layer: dark intro on the left, form on the right. Opens from any #brief link. */
export default function BriefModal() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(null)

  const openForm = useCallback(() => setOpen(true), [])
  useAnchorTrigger('#brief', openForm, 'open-brief')

  const close = useCallback(() => {
    setOpen(false)
    setSent(null)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const name = new FormData(e.currentTarget).get('name')
    setSent(String(name).split(' ')[0])
  }

  return (
    <ModalShell open={open} onClose={close} labelledBy="brief-title" className="z-[100] bg-page desk:flex-row desk:overflow-hidden">
      <div className="flex flex-none flex-col justify-between bg-ink p-6 text-white desk:w-1/2 desk:p-12">
        <img src="/assets/footer/logo.svg" alt="Almost Human" width="132.878" height="40" className="h-10 w-[132.878px]" />
        <div className="py-12">
          <Eyebrow>[ Contact ]</Eyebrow>
          <h2 id="brief-title" className="m-0 mt-6 font-editorial text-[40px] font-extralight leading-[1.1] desk:text-[3.5rem]">
            Tell us what you want to make.
          </h2>
          <p className="t m-0 mt-6 text-base font-light">
            Prefer e-mail? <a href="mailto:office@almosthuman.tech" className="underline">office@almosthuman.tech</a>
          </p>
          <p className="t m-0 mt-2 text-base font-light text-white/60">We reply within 24 hours.</p>
          <ul className="m-0 mt-10 flex list-none flex-col gap-5 p-0">
            {[
              'Both founders read your brief, no account managers in between.',
              'Within 24 hours you hear from us, with questions or a first view.',
              'If it fits, we book a 30-minute call and send a clear plan.',
            ].map((t, i) => (
              <li key={t} className="flex gap-5 border-t border-slate pt-5 text-sm font-light">
                <span className="font-label text-white/50">{`0${i + 1}`}</span>
                <p className="m-0">{t}</p>
              </li>
            ))}
          </ul>
        </div>
        <span />
      </div>

      <div className="relative p-6 desk:w-1/2 desk:overflow-y-auto desk:p-12">
        <button type="button" onClick={close} className="absolute right-6 top-6 border-0 bg-transparent text-sm font-medium text-charcoal desk:right-12 desk:top-8">
          Close ×
        </button>
        {sent === null ? (
          <form onSubmit={submit} className="mx-auto mt-10 flex max-w-[34rem] flex-col gap-8 desk:mt-8">
            <fieldset className="m-0 border-0 p-0">
              <legend className="p-0 text-sm font-medium">What kind of company are you? *</legend>
              <Chips type="radio" name="company_type" values={companyTypes} />
            </fieldset>
            <fieldset className="m-0 border-0 p-0">
              <legend className="p-0 text-sm font-medium">What do you need? <em className="font-light text-charcoal/50 not-italic">Pick any</em></legend>
              <Chips type="checkbox" name="needs" values={needs} />
            </fieldset>
            <div className="grid gap-6 desk:grid-cols-2">
              <label className="text-sm font-medium">Your name *<input name="name" required maxLength={200} placeholder="Ada Lovelace" autoComplete="name" className={field} /></label>
              <label className="text-sm font-medium">Work email *<input name="email" type="email" required maxLength={254} placeholder="ada@company.com" autoComplete="email" className={field} /></label>
            </div>
            <label className="text-sm font-medium">Company <em className="font-light text-charcoal/50 not-italic">Optional</em><input name="company" maxLength={200} placeholder="Company name or website" autoComplete="organization" className={field} /></label>
            <label className="text-sm font-medium">How can we help? *<textarea name="message" rows={4} required maxLength={5000} placeholder="A few words are enough: what you are building, where you are stuck, what a good result looks like." className={field} /></label>
            <label className="flex items-start gap-3 text-sm font-light">
              <input type="checkbox" name="consent" required className="mt-1 size-4 accent-ink" />
              <span>I accept the Terms &amp; conditions and the Privacy policy. *</span>
            </label>
            <div className="flex items-center gap-5">
              <Button as="button" type="submit" size="lg">Send brief</Button>
              <span className="text-sm font-light text-charcoal/60">We reply within 24 hours.</span>
            </div>
          </form>
        ) : (
          <div className="mx-auto mt-24 max-w-[34rem]">
            <span aria-hidden="true" className="grid size-14 place-items-center rounded-full bg-ink text-2xl text-white">✓</span>
            <h3 className="m-0 mt-8 font-editorial text-[40px] font-extralight leading-[1.1]">
              Thank you{sent ? `, ${sent}` : ''}. Brief received.
            </h3>
            <p className="m-0 mt-5 text-base font-light leading-7">
              We reply within 24 hours, from one of the two founders. In the meantime, if it is urgent, book a call straight away.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" href="https://cal.com/magda-nadolna/30min" target="_blank" rel="noopener">Book an intro call</Button>
              <Button as="button" type="button" size="lg" variant="ghost" onClick={close}>Back to the site</Button>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  )
}
