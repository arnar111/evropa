import { useState } from 'react'
import { Section } from '../lib.jsx'
import { COMPARE } from '../content.jsx'

export default function Compare() {
  const [onlyChanges, setOnlyChanges] = useState(false)
  const rows = COMPARE.filter((r) => !onlyChanges || !r.same)
  return (
    <Section
      id="breytist"
      num="06"
      kicker="EES í dag · ESB á morgun"
      title="Hvað breytist í raun og veru?"
      lead="Stór hluti umræðunnar snýst um hluti sem breytast alls ekki við aðild. Taflan sýnir muninn — kveiktu á síunni til að sjá aðeins það sem raunverulega breytist."
    >
      <label className="mb-4 flex w-fit cursor-pointer items-center gap-2.5 rounded-full border border-hairline bg-white px-4 py-2 text-[13.5px] font-medium">
        <input type="checkbox" checked={onlyChanges} onChange={(e) => setOnlyChanges(e.target.checked)} className="h-4 w-4 accent-[#c22f3d]" />
        Sýna aðeins það sem breytist
      </label>
      <div className="overflow-x-auto rounded-xl border border-hairline bg-white">
        <table className="w-full min-w-[680px] border-collapse text-[13.5px]">
          <thead>
            <tr className="bg-navy text-left text-white">
              <th className="px-4 py-3 font-semibold">Svið</th>
              <th className="px-4 py-3 font-semibold">Staðan í dag (EES + Schengen)</th>
              <th className="px-4 py-3 font-semibold">Við fulla aðild</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-t border-hairline odd:bg-white even:bg-paper align-top">
                <td className="px-4 py-3 font-semibold text-navy">
                  {r.k}
                  {r.same && <span className="ml-2 rounded-full bg-moss/10 px-2 py-0.5 text-[10.5px] font-semibold text-moss">óbreytt</span>}
                </td>
                <td className="px-4 py-3 leading-6 text-ink-2">{r.now}</td>
                <td className={`px-4 py-3 leading-6 ${r.same ? 'text-ink-2' : 'font-medium text-ink'}`}>{r.then}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
