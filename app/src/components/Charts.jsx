import { useEffect, useMemo, useState } from 'react'
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ReferenceDot,
} from 'recharts'
import { Section, COLORS, nf } from '../lib.jsx'
import { CHART_TABS } from '../content.jsx'
import DATA from '../data/data.json'

const LINE_COLORS = [COLORS.is, COLORS.eu, COLORS.moss, COLORS.gold]

function PaperTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-hairline bg-white px-3 py-2 text-[12.5px] shadow-md">
      <div className="font-semibold text-navy">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="mt-0.5 flex items-center gap-2 tabular-nums">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: p.color || p.payload?.fill }} />
          <span className="text-ink-2">{p.name}:</span>
          <b>{nf(p.value, 2)} {unit}</b>
        </div>
      ))}
    </div>
  )
}

function LinePanel({ chart }) {
  const [hidden, setHidden] = useState({})
  const rows = useMemo(
    () => chart.labels.map((l, i) => {
      const r = { label: l }
      chart.series.forEach((s) => { r[s.name] = s.values[i] })
      return r
    }),
    [chart],
  )
  const toggle = (e) => setHidden((h) => ({ ...h, [e.value]: !h[e.value] }))
  return (
    <ResponsiveContainer width="100%" height={340}>
      <LineChart data={rows} margin={{ top: 12, right: 18, left: -8, bottom: 4 }}>
        <CartesianGrid stroke="#e6e1d5" vertical={false} />
        <XAxis dataKey="label" tickMargin={8} interval="preserveStartEnd" />
        <YAxis width={44} />
        <Tooltip content={<PaperTooltip unit={chart.unit} />} />
        {chart.series.length > 1 && (
          <Legend
            onClick={toggle}
            wrapperStyle={{ fontSize: 12.5, cursor: 'pointer' }}
            formatter={(v) => <span style={{ color: hidden[v] ? '#b9b2a2' : '#1a1d23' }}>{v}</span>}
          />
        )}
        {chart.series.map((s, i) => (
          <Line
            key={s.name}
            type="monotone"
            dataKey={s.name}
            stroke={LINE_COLORS[i % LINE_COLORS.length]}
            strokeWidth={2.4}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
            hide={!!hidden[s.name]}
            connectNulls
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

function barFill(key, label, i, n) {
  if (key === 'verdlag') return label === 'ESB27' ? COLORS.eu : label === 'Ísland' ? COLORS.is : COLORS.sand
  if (key === 'vidskipti') return i === 0 ? COLORS.eu : COLORS.sand
  return i === n - 1 ? COLORS.eu : COLORS.is
}

function BarPanel({ chart, chartKey }) {
  const rows = chart.labels.map((l, i) => ({ label: l, gildi: chart.values[i] }))
  return (
    <ResponsiveContainer width="100%" height={Math.max(240, rows.length * 44 + 60)}>
      <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 44, left: 8, bottom: 4 }}>
        <CartesianGrid stroke="#e6e1d5" horizontal={false} />
        <XAxis type="number" />
        <YAxis type="category" dataKey="label" width={210} tick={{ fontSize: 11.5 }} />
        <Tooltip content={<PaperTooltip unit={chart.unit} />} cursor={{ fill: '#efece4' }} />
        <Bar dataKey="gildi" name={chart.unit} radius={[0, 5, 5, 0]} label={{ position: 'right', fontSize: 11.5, formatter: (v) => nf(v, 1) }}>
          {rows.map((r, i) => (
            <Cell key={r.label} fill={barFill(chartKey, r.label, i, rows.length)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default function Charts() {
  const [tab, setTab] = useState(CHART_TABS[0])
  const [bump, setBump] = useState(0)
  const chart = DATA.charts[tab.key]

  // Ef síðan hleðst í ósýnilegum glugga (0 px) þarf að endurfesta myndritið
  // þegar glugginn fær stærð — ResponsiveContainer jafnar sig ekki sjálfur.
  useEffect(() => {
    if (window.innerWidth > 0) return
    const h = () => {
      if (window.innerWidth > 0) {
        setBump((b) => b + 1)
        window.removeEventListener('resize', h)
      }
    }
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])
  return (
    <Section
      id="tolur"
      num="02"
      kicker="Gagnasafnið"
      title="Tölurnar sem máli skipta"
      lead="Tíu gagnaraðir sem draga fram muninn á Íslandi og evrusvæðinu. Smelltu á flipana til að skoða — og á skýringarnar til að fela og sýna línur."
    >
      <div className="flex flex-wrap gap-1.5">
        {CHART_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t)}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              tab.key === t.key
                ? 'border-navy bg-navy text-white'
                : 'border-hairline bg-white text-ink-2 hover:border-navy/40 hover:text-navy'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-hairline bg-white p-4 md:p-6">
        {tab.type === 'line' ? <LinePanel key={`${tab.key}-${bump}`} chart={chart} /> : <BarPanel key={`${tab.key}-${bump}`} chart={chart} chartKey={tab.key} />}
        <p className="mt-3 border-t border-hairline pt-3 text-[12px] italic text-ink-2">
          Heimildir: {tab.src}
        </p>
      </div>
    </Section>
  )
}
