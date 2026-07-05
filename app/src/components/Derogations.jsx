import { useState } from 'react'
import { Section } from '../lib.jsx'
import DATA from '../data/data.json'

const PERM_STYLE = {
  varanlegt: 'bg-moss/10 text-moss border-moss/30',
  tímabundið: 'bg-gold/10 text-gold border-gold/40',
  hafnað: 'bg-isred/10 text-isred border-isred/30',
  annað: 'bg-navy/10 text-navy border-navy/30',
}
const PERM_LABEL = { varanlegt: 'Varanlegt', tímabundið: 'Tímabundið', hafnað: 'Hafnað/féll', annað: 'Sérstaða' }
const FLAGS = {
  finnland: '🇫🇮', svíþjóð: '🇸🇪', álandseyjar: '🇦🇽', danmörk: '🇩🇰', malta: '🇲🇹',
  noregur: '🇳🇴', ísland: '🇮🇸', bretland: '🇬🇧', portúgal: '🇵🇹', spánn: '🇪🇸',
  azoreyjar: '🇵🇹', pólland: '🇵🇱', austurríki: '🇦🇹', írland: '🇮🇪', eistland: '🇪🇪', lettland: '🇱🇻',
}
const flag = (c) => {
  const k = c.toLowerCase()
  for (const key of Object.keys(FLAGS)) if (k.includes(key)) return FLAGS[key]
  return '🇪🇺'
}

export default function Derogations() {
  const { cases } = DATA
  const derog = DATA.derog
  const [filter, setFilter] = useState('Allt')
  const kinds = ['Allt', ...new Set(cases.map((c) => c.permanent).filter(Boolean))]
  const shown = cases.filter((c) => filter === 'Allt' || c.permanent === filter)

  return (
    <Section
      id="undanthagur"
      num="04"
      kicker="Lagalega spurningin"
      title="Undanþágur: hvað er raunhæft að semja um?"
      lead={derog.summary || 'Rannsókn á lagaumgjörð undanþága í ESB-rétti stendur yfir — niðurstöður birtast hér.'}
    >
      {cases.length > 0 && (
        <>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {kinds.map((k) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${
                  filter === k ? 'border-navy bg-navy text-white' : 'border-hairline bg-white text-ink-2 hover:text-navy'
                }`}
              >
                {k === 'Allt' ? 'Öll fordæmi' : PERM_LABEL[k] || k}
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((c, i) => (
              <article key={i} className="rounded-xl border border-hairline bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[13px] font-semibold text-ink">
                    <span className="mr-1.5 text-lg align-[-2px]">{flag(c.country)}</span>
                    {c.country} · {c.year}
                  </div>
                  {c.permanent && (
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${PERM_STYLE[c.permanent] || PERM_STYLE.annað}`}>
                      {PERM_LABEL[c.permanent] || c.permanent}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-[13.5px] font-medium leading-6 text-navy">{c.what}</p>
                {c.detail && <p className="mt-1.5 text-[12.5px] leading-5.5 text-ink-2">{c.detail}</p>}
                {c.source_url && (
                  <a href={c.source_url} target="_blank" rel="noopener" className="mt-2 inline-block text-[12px] text-eu underline decoration-eu/30 hover:decoration-eu">
                    heimild ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </>
      )}

      {(derog.pros.length > 0 || derog.cons.length > 0) && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-moss/25 bg-moss/5 p-5">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-moss">Það sem styður haldbærar sérlausnir</h3>
            <ul className="mt-3 space-y-2.5">
              {derog.pros.map((p, i) => (
                <li key={i} className="flex gap-2.5 text-[13.5px] leading-6"><span className="mt-0.5 font-bold text-moss">+</span>{p}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-isred/25 bg-isred/5 p-5">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-isred">Það sem dregur úr líkunum</h3>
            <ul className="mt-3 space-y-2.5">
              {derog.cons.map((c, i) => (
                <li key={i} className="flex gap-2.5 text-[13.5px] leading-6"><span className="mt-0.5 font-bold text-isred">−</span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Section>
  )
}
