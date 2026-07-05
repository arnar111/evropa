import { useMemo, useState } from 'react'
import { Section } from '../lib.jsx'
import DATA from '../data/data.json'

export default function Sources() {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('Allt')
  const groups = useMemo(() => ['Allt', ...new Set(DATA.sources.map((s) => s.group))], [])
  const shown = DATA.sources.filter(
    (s) =>
      (group === 'Allt' || s.group === group) &&
      (q === '' || (s.title + s.publisher + s.url).toLowerCase().includes(q.toLowerCase())),
  )
  return (
    <Section
      id="heimildir"
      num="11"
      kicker={`${DATA.sources.length} færslur · hver tala á sér slóð`}
      title="Heimildaskrá"
      lead="Allar heimildir greiningarinnar, flokkaðar eftir rannsóknarsviðum og leitarbærar. Mikilvægustu tölulegu fullyrðingarnar voru að auki sannreyndar af óháðum yfirferðaraðilum — sjá aðferðafræði neðst."
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Leita í heimildum…"
          className="w-full rounded-lg border border-hairline bg-white px-4 py-2.5 text-[14px] outline-none placeholder:text-ink-2/60 focus:border-navy sm:max-w-xs"
        />
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="rounded-lg border border-hairline bg-white px-3 py-2.5 text-[13.5px] text-ink"
        >
          {groups.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <span className="self-center text-[12.5px] text-ink-2">{shown.length} af {DATA.sources.length}</span>
      </div>
      <div className="max-h-[480px] overflow-y-auto rounded-xl border border-hairline bg-white">
        <ol className="divide-y divide-hairline/60">
          {shown.map((s, i) => (
            <li key={i} className="px-5 py-2.5 text-[13px] leading-5.5">
              <a href={s.url} target="_blank" rel="noopener" className="font-medium text-navy hover:text-eu hover:underline">
                {s.title}
              </a>
              <span className="text-ink-2"> — {s.publisher}{s.year ? `, ${s.year}` : ''}</span>
              <span className="ml-2 rounded-full bg-paper-2 px-2 py-0.5 text-[10.5px] text-ink-2">{s.group}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
