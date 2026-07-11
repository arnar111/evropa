import { Section } from '../lib.jsx'
import { HANDAN } from '../content.jsx'

// Litamerkingar samræmdar Raddirnar-kaflanum: moss = já-hlið, isred = nei-hlið, gold = hlutlaust.
const SIDE = {
  med: { chip: 'bg-moss/10 text-moss border-moss/30', bar: 'border-l-moss' },
  gegn: { chip: 'bg-isred/10 text-isred border-isred/30', bar: 'border-l-isred' },
  hlutlaus: { chip: 'bg-gold/10 text-gold border-gold/40', bar: 'border-l-gold' },
}

export default function Beyond() {
  return (
    <Section
      id="handan"
      num="08"
      kicker="Gildin og hugmyndafræðin"
      title="Handan talnanna"
      lead="Stór hluti umræðunnar um ESB-aðild lýtur að þáttum sem tölur og gögn skera ekki úr um: öryggi, gildum, fullveldi og afstöðu til Evrópusambandsins sjálfs. Hér er sú vídd kortlögð án einkunnagjafar — hver afstaða er eignuð þeim sem halda henni fram. Þessi rök eru jafn lögmæt og hin tölulegu; fólk vegur þau eftir eigin gildismati."
    >
      <div className="space-y-8">
        {HANDAN.map((block, i) => (
          <div key={i}>
            <h3 className="font-display text-xl font-bold text-navy md:text-2xl">{block.t}</h3>
            <p className="mt-2 max-w-3xl text-[14px] leading-6.5 text-ink-2">{block.intro}</p>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {block.views.map((v, j) => {
                const s = SIDE[v.side] || SIDE.hlutlaus
                return (
                  <div key={j} className={`rounded-xl border border-hairline border-l-4 bg-white p-5 ${s.bar}`}>
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${s.chip}`}>
                      {v.label}
                    </span>
                    <p className="mt-3 text-[13.5px] leading-6 text-ink">{v.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-3xl rounded-lg border border-hairline bg-paper-2/70 p-4 text-[13px] leading-6 text-ink-2">
        Þessi kafli tekur ekki afstöðu. Hann er hér vegna þess að gagnadrifin samantekt sem sleppir
        gildarökunum gefur ranga mynd af því um hvað umræðan raunverulega snýst — aðild að
        Evrópusambandinu er risavaxið skref og verður ekki einangruð við samningstæknileg atriði.
      </p>
    </Section>
  )
}
