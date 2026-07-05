import { Section } from '../lib.jsx'

const TAG_STYLE = {
  Kannanir: 'bg-navy/10 text-navy',
  Efnahagur: 'bg-eu/10 text-eu',
  Pólitík: 'bg-isred/10 text-isred',
  Landbúnaður: 'bg-moss/10 text-moss',
  Sjávarútvegur: 'bg-eu/10 text-eu',
  Viðræður: 'bg-gold/15 text-gold',
}

const fmtDate = (iso) => {
  const [y, mo, d] = iso.split('-').map(Number)
  const M = ['jan.', 'feb.', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'sept.', 'okt.', 'nóv.', 'des.']
  return `${d}. ${M[mo - 1]} ${y}`
}

export default function News() {
  const news = window.__NEWS__ || { updated: null, items: [] }
  return (
    <Section
      id="frettir"
      num="10"
      kicker={news.updated ? `Uppfært sjálfvirkt · síðast ${fmtDate(news.updated)}` : 'Fréttavakt'}
      title="Fréttavaktin"
      lead="Nýjustu fréttir af Evrópumálunum — kannanir, efnahagstölur og vendingar í aðdraganda atkvæðagreiðslunnar. Þessi hluti uppfærist sjálfkrafa á hverjum degi."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {news.items.map((n, i) => (
          <a
            key={i}
            href={n.url}
            target="_blank"
            rel="noopener"
            className="group rounded-xl border border-hairline bg-white p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ${TAG_STYLE[n.tag] || 'bg-paper-2 text-ink-2'}`}>
                {n.tag}
              </span>
              <time className="text-[11.5px] tabular-nums text-ink-2">{fmtDate(n.date)}</time>
            </div>
            <h3 className="mt-3 font-display text-[15.5px] font-bold leading-6 text-navy group-hover:underline decoration-gold/60 underline-offset-2">
              {n.title}
            </h3>
            <p className="mt-2 text-[13px] leading-5.5 text-ink-2">{n.summary}</p>
            <div className="mt-3 text-[11.5px] font-semibold text-eu">{n.source} ↗</div>
          </a>
        ))}
      </div>
      {news.items.length === 0 && (
        <p className="rounded-xl border border-hairline bg-white p-6 text-[14px] text-ink-2">
          Engar fréttir í vaktinni enn — hún fyllist við næstu daglegu uppfærslu.
        </p>
      )}
    </Section>
  )
}
