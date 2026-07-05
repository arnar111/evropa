import { useState } from 'react'
import { Section } from '../lib.jsx'
import DATA from '../data/data.json'

const STANCE = {
  med: { label: 'Jákvæð/ur gagnvart aðild', cls: 'border-l-moss', dot: 'bg-moss' },
  gegn: { label: 'Gagnrýnin/n á aðild', cls: 'border-l-isred', dot: 'bg-isred' },
  hlutlaus: { label: 'Hlutlaus/greinandi', cls: 'border-l-gold', dot: 'bg-gold' },
}
const GROUPS = ['Allir', 'ESB', 'Ísland', 'Lagaumgjörðin']

export default function Quotes() {
  const [group, setGroup] = useState('Allir')
  const [stance, setStance] = useState('allar')
  const quotes = DATA.quotes.filter(
    (q) => (group === 'Allir' || q.group === group) && (stance === 'allar' || q.stance === stance),
  )
  if (DATA.quotes.length === 0) {
    return (
      <Section id="raddir" num="05" kicker="Viðtölin og yfirlýsingarnar" title="Raddirnar"
        lead="Söfnun ummæla ráðamanna ESB og íslenskra þingmanna stendur yfir — tilvitnanir birtast hér með heimildum." />
    )
  }
  return (
    <Section
      id="raddir"
      num="05"
      kicker="Viðtölin og yfirlýsingarnar"
      title="Raddirnar: Brussel og Austurvöllur"
      lead="Bein ummæli þeirra sem munu semja, greiða atkvæði eða beita neitunarvaldi — úr viðtölum, ræðum og yfirlýsingum, hvert með heimild. Merkingar sýna afstöðu til þess að aðildarferli Íslands gangi greiðlega."
    >
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {GROUPS.map((g) => (
          <button key={g} onClick={() => setGroup(g)}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${
              group === g ? 'border-navy bg-navy text-white' : 'border-hairline bg-white text-ink-2 hover:text-navy'
            }`}>
            {g === 'ESB' ? 'Raddir ESB' : g === 'Ísland' ? 'Raddir Íslands' : g}
          </button>
        ))}
        <span className="mx-2 h-5 w-px bg-hairline" />
        {['allar', 'med', 'gegn', 'hlutlaus'].map((s) => (
          <button key={s} onClick={() => setStance(s)}
            className={`rounded-full border px-3 py-1.5 text-[12.5px] ${
              stance === s ? 'border-gold bg-gold/15 text-ink font-semibold' : 'border-hairline bg-white text-ink-2'
            }`}>
            {s === 'allar' ? 'Allar afstöður' : s === 'med' ? 'Með' : s === 'gegn' ? 'Gegn' : 'Hlutlaus'}
          </button>
        ))}
      </div>
      <div className="columns-1 gap-4 md:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        {quotes.map((q, i) => {
          const st = STANCE[q.stance] || STANCE.hlutlaus
          return (
            <blockquote key={i} className={`rounded-xl border border-hairline border-l-4 bg-white p-5 ${st.cls}`}>
              <p className="font-display text-[15px] italic leading-7 text-ink">„{q.quote}“</p>
              <footer className="mt-3 flex items-start gap-2 text-[12.5px]">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${st.dot}`} title={st.label} />
                <div>
                  <b className="text-navy">{q.person}</b>
                  <span className="text-ink-2"> — {q.role}{q.date ? `, ${q.date}` : ''}</span>
                  {q.source_url && (
                    <a href={q.source_url} target="_blank" rel="noopener" className="ml-1.5 text-eu underline decoration-eu/30 hover:decoration-eu">heimild ↗</a>
                  )}
                </div>
              </footer>
            </blockquote>
          )
        })}
      </div>
    </Section>
  )
}
