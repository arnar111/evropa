import { useEffect, useState } from 'react'

const TARGET = new Date('2026-08-29T09:00:00')

function useCountdown() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const ms = Math.max(0, TARGET - now)
  return {
    d: Math.floor(ms / 864e5),
    h: Math.floor(ms / 36e5) % 24,
    m: Math.floor(ms / 6e4) % 60,
    s: Math.floor(ms / 1e3) % 60,
    done: ms === 0,
  }
}

/** 12 gullstjörnur ESB í hring — ein rauð stjarna (Ísland) nálgast hringinn. */
function Stars() {
  const star = (cx, cy, r, fill, key) => {
    const pts = []
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2
      const rr = i % 2 === 0 ? r : r * 0.4
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`)
    }
    return <polygon key={key} points={pts.join(' ')} fill={fill} />
  }
  const ring = []
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI / 6) * i - Math.PI / 2
    ring.push(star(160 + 110 * Math.cos(a), 160 + 110 * Math.sin(a), 11, '#b8912f', i))
  }
  return (
    <svg viewBox="0 0 320 320" className="h-56 w-56 opacity-90 md:h-72 md:w-72" aria-hidden="true">
      <circle cx="160" cy="160" r="110" fill="none" stroke="#b8912f" strokeOpacity=".25" strokeDasharray="3 6" />
      {ring}
      {star(160, 160, 17, '#c22f3d', 'is')}
      <text x="160" y="205" textAnchor="middle" fontSize="12" fill="#ffffff99" fontFamily="Georgia, serif" fontStyle="italic">
        Ísland
      </text>
    </svg>
  )
}

function Unit({ v, label }) {
  return (
    <div className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-center backdrop-blur-sm">
      <div className="font-display text-2xl font-bold tabular-nums md:text-3xl">{String(v).padStart(2, '0')}</div>
      <div className="text-[10px] uppercase tracking-widest text-white/60">{label}</div>
    </div>
  )
}

export default function Hero() {
  const { d, h, m, s, done } = useCountdown()
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,51,153,.55),transparent_60%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 py-16 md:flex-row md:py-24">
        <div className="max-w-2xl">
          <p className="kicker">Gagnadrifin greining · uppfærð daglega</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">
            Á Ísland að ganga í Evrópusambandið?
          </h1>
          <p className="mt-5 max-w-xl text-[15.5px] leading-7 text-white/75">
            Tólf svið samfélagsins krufin með sannreyndum tölum frá Hagstofunni, Seðlabankanum,
            Eurostat og OECD — ásamt lagagreiningu á undanþágum, fordæmum annarra ríkja og röddum
            þeirra sem ráða för í Brussel og við Austurvöll.
          </p>
          <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm">
            <p className="text-[13px] font-semibold text-gold">
              Þjóðaratkvæðagreiðsla 29. ágúst 2026
            </p>
            <p className="mt-0.5 text-[13px] text-white/70">
              „Á Ísland að hefja á ný aðildarviðræður við Evrópusambandið?“
            </p>
            {done ? (
              <p className="mt-3 font-display text-xl font-bold">Kjördagur er runninn upp.</p>
            ) : (
              <div className="mt-3 grid w-fit grid-cols-4 gap-2">
                <Unit v={d} label="dagar" />
                <Unit v={h} label="klst" />
                <Unit v={m} label="mín" />
                <Unit v={s} label="sek" />
              </div>
            )}
          </div>
        </div>
        <div className="hidden shrink-0 md:block">
          <Stars />
        </div>
      </div>
    </header>
  )
}
