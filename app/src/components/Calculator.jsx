import { useState } from 'react'
import { Section, nf } from '../lib.jsx'

const IS_RATE = 0.0919 // Arion, óverðtryggt breytilegt, mars 2026
const EA_RATE = 0.0348 // ECB samsettur vísir nýrra íbúðalána, maí 2026

const annuity = (P, annual, years = 30) => {
  const r = annual / 12
  const n = years * 12
  return (P * r) / (1 - Math.pow(1 + r, -n))
}

export default function Calculator() {
  const [m, setM] = useState(40)
  const P = m * 1e6
  const diffYear = P * (IS_RATE - EA_RATE)
  const payIS = annuity(P, IS_RATE)
  const payEA = annuity(P, EA_RATE)
  return (
    <Section
      id="reiknivel"
      num="07"
      kicker="Þitt heimili"
      title="Hvað þýðir vaxtamunurinn fyrir þitt lán?"
      lead="Óverðtryggðir breytilegir íbúðalánavextir á Íslandi eru um 9,2% en meðalvextir nýrra íbúðalána á evrusvæðinu 3,48% (2026). Dragðu sleðann og sjáðu muninn fyrir lán af þinni stærð."
    >
      <div className="rounded-xl border border-hairline bg-white p-6 md:p-8">
        <div className="flex items-baseline justify-between">
          <label htmlFor="loan" className="text-[14px] font-semibold text-navy">Höfuðstóll láns</label>
          <span className="font-display text-3xl font-bold tabular-nums text-navy">{m} <span className="text-lg">m.kr.</span></span>
        </div>
        <input
          id="loan" type="range" min="10" max="100" step="5" value={m}
          onChange={(e) => setM(+e.target.value)}
          className="mt-3 w-full accent-[#c22f3d]"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-paper p-4 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-2">Munur á vaxtakostnaði</div>
            <div className="mt-1 font-display text-2xl font-bold tabular-nums text-isred">{nf(diffYear / 1e6, 1)} m.kr.</div>
            <div className="text-[12px] text-ink-2">á ári (fyrsta árið)</div>
          </div>
          <div className="rounded-lg bg-paper p-4 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-2">Mánaðargreiðsla @ 9,19%</div>
            <div className="mt-1 font-display text-2xl font-bold tabular-nums text-navy">{nf(Math.round(payIS / 1e3), 0)} þús.</div>
            <div className="text-[12px] text-ink-2">30 ára jafngreiðslulán</div>
          </div>
          <div className="rounded-lg bg-paper p-4 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-2">Mánaðargreiðsla @ 3,48%</div>
            <div className="mt-1 font-display text-2xl font-bold tabular-nums text-eu">{nf(Math.round(payEA / 1e3), 0)} þús.</div>
            <div className="text-[12px] text-ink-2">30 ára jafngreiðslulán</div>
          </div>
        </div>
        <p className="mt-5 text-[12px] italic leading-5 text-ink-2">
          Einföldun: fastir vextir yfir líftíma, án skatta og verðbóta. Þetta er ekki loforð um íslenska vexti
          með evru — hluti munarins skýrist af öðru en gjaldmiðlinum, og evran fengist ekki strax við aðild.
          Sjá fyrirvara í matinu.
        </p>
      </div>
    </Section>
  )
}
