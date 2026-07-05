import { Section, useCountUp, nf } from '../lib.jsx'
import { STATS } from '../content.jsx'

const TONE = {
  is: 'text-isred',
  eu: 'text-eu',
  moss: 'text-moss',
  navy: 'text-navy',
}

function Stat({ s }) {
  const [ref, val] = useCountUp(s.value, { decimals: s.decimals })
  return (
    <div ref={ref} className="rounded-xl border border-hairline bg-white p-5 shadow-[0_1px_2px_rgba(26,29,35,.04)]">
      <div className={`font-display text-[34px] font-bold leading-none tabular-nums ${TONE[s.tone]}`}>
        {s.prefix || ''}{nf(val, s.decimals)}{s.suffix}
      </div>
      <div className="mt-2 text-[13.5px] font-semibold text-ink">{s.label}</div>
      <div className="mt-0.5 text-[12.5px] text-ink-2">{s.sub}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <Section
      id="hnotskurn"
      num="01"
      kicker="Staðan um mitt ár 2026"
      title="Í hnotskurn"
      lead="Ísland hefur nú þegar mest af efnahagslegum ávinningi Evrópusamstarfsins í gegnum EES og Schengen. Full aðild bætti í raun við fernu: atkvæðisrétti, tollabandalagi, leið að evrunni — og þátttöku í sjávarútvegs- og landbúnaðarstefnunum, sem er jafnframt stærsta fórnin."
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <Stat key={s.label} s={s} />
        ))}
      </div>
    </Section>
  )
}
