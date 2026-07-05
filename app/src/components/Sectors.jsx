import { useState } from 'react'
import { Section, Badge, BADGE_LABEL } from '../lib.jsx'
import DATA from '../data/data.json'

const FILTERS = ['Allt', 'MIKIL', 'MIÐLUNGS', 'LÍTIL']
const TABS = ['Yfirlit', 'Rök með', 'Rök gegn', 'Staðreyndir']

function SectorCard({ s }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('Yfirlit')
  return (
    <article className="overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start justify-between gap-3 p-5 text-left"
        aria-expanded={open}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[17px] font-bold text-navy">{s.title}</h3>
            <Badge kind={s.badge} />
          </div>
          {!open && <p className="mt-2 line-clamp-2 text-[13.5px] leading-6 text-ink-2">{s.intro}</p>}
        </div>
        <span className={`mt-1 shrink-0 text-ink-2 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden>▾</span>
      </button>

      {open && (
        <div className="border-t border-hairline px-5 pb-5">
          <div className="mt-4 flex gap-1">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium ${
                  tab === t ? 'bg-navy text-white' : 'text-ink-2 hover:bg-paper-2'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="mt-4 text-[14px] leading-7">
            {tab === 'Yfirlit' && (
              <>
                <p>{s.intro}</p>
                <p className="mt-3 rounded-lg border-l-[3px] border-gold bg-paper px-4 py-3 text-[13.5px] italic text-ink">
                  <b className="not-italic">Niðurstaða:</b> {s.verdict}
                </p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-[13px] font-semibold text-eu">Ítarleg samantekt rannsóknar</summary>
                  <p className="mt-2 text-[13.5px] leading-6 text-ink-2">{s.summary}</p>
                </details>
              </>
            )}
            {tab === 'Rök með' && (
              <ul className="space-y-2.5">
                {s.pros.map((p, i) => (
                  <li key={i} className="flex gap-2.5 text-[13.5px] leading-6">
                    <span className="mt-0.5 font-bold text-moss">+</span>{p}
                  </li>
                ))}
              </ul>
            )}
            {tab === 'Rök gegn' && (
              <ul className="space-y-2.5">
                {s.cons.map((c, i) => (
                  <li key={i} className="flex gap-2.5 text-[13.5px] leading-6">
                    <span className="mt-0.5 font-bold text-isred">−</span>{c}
                  </li>
                ))}
              </ul>
            )}
            {tab === 'Staðreyndir' && (
              <ul className="space-y-2.5">
                {s.facts.map((f, i) => (
                  <li key={i} className="text-[13.5px] leading-6">
                    • {f.fact}
                    {f.url && (
                      <a href={f.url} target="_blank" rel="noopener" className="ml-1.5 text-[12px] text-eu underline decoration-eu/30 hover:decoration-eu">
                        heimild ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export default function Sectors() {
  const [filter, setFilter] = useState('Allt')
  const sectors = DATA.sectors.filter((s) => filter === 'Allt' || s.badge === filter)
  return (
    <Section
      id="svid"
      num="03"
      kicker="Atvinnugrein fyrir atvinnugrein"
      title="Sviðin tólf"
      lead="Aðild leggst afar misjafnt á svið samfélagsins. Merkimiðinn sýnir hve miklu hún myndi breyta umfram núverandi EES-stöðu — síaðu eftir vægi og opnaðu spjöldin til að sjá rök beggja fylkinga og staðreyndirnar að baki."
    >
      <div className="mb-5 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${
              filter === f ? 'border-navy bg-navy text-white' : 'border-hairline bg-white text-ink-2 hover:text-navy'
            }`}
          >
            {f === 'Allt' ? 'Öll svið' : BADGE_LABEL[f]}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sectors.map((s) => (
          <SectorCard key={s.key} s={s} />
        ))}
      </div>
    </Section>
  )
}
