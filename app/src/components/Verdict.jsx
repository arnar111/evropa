import { useState } from 'react'
import { Section } from '../lib.jsx'
import { VERDICT, TIMELINE } from '../content.jsx'

export default function Verdict() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Section id="mat" num="09" kicker="Niðurstaðan" title="Matið: já eða nei?" tone="dark"
        lead={VERDICT.intro}>
        <p className="font-display text-3xl font-bold text-gold md:text-4xl">„{VERDICT.headline}“</p>
        <div className="mt-7 space-y-2">
          {VERDICT.points.map((p, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-white/12 bg-white/[.04]">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span className="font-display text-xl font-bold tabular-nums text-gold/80">{i + 1}</span>
                <span className="flex-1 text-[14.5px] font-semibold">{p.t}</span>
                <span className={`text-white/50 transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden>▾</span>
              </button>
              {open === i && (
                <p className="border-t border-white/10 px-5 py-4 pl-[52px] text-[13.5px] leading-6.5 text-white/80">{p.d}</p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-7 rounded-lg border border-gold/30 bg-gold/8 p-5">
          <p className="text-[12px] font-bold uppercase tracking-wider text-gold">Fyrirvararnir</p>
          <p className="mt-2 text-[13.5px] leading-6.5 text-white/80">{VERDICT.caveat}</p>
        </div>
      </Section>

      <Section id="timalina" num="10" kicker="Vegferðin" title="Raunhæf tímalína"
        lead="Frá þjóðaratkvæðagreiðslu til evru gætu liðið um tíu ár — og hvert skref getur stöðvað ferlið.">
        <ol className="relative ml-3 border-l-2 border-navy/20">
          {TIMELINE.map((t, i) => (
            <li key={i} className="relative mb-7 pl-7 last:mb-0">
              <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-[3px] border-paper bg-navy" />
              <div className="text-[12px] font-bold uppercase tracking-wider text-gold">{t.when}</div>
              <div className="mt-0.5 font-display text-[16.5px] font-bold text-navy">{t.what}</div>
              <p className="mt-1 max-w-2xl text-[13.5px] leading-6 text-ink-2">{t.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
