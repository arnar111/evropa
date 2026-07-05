import { useEffect, useRef, useState } from 'react'

export const COLORS = {
  is: '#c22f3d',
  eu: '#003399',
  moss: '#2c6e49',
  gold: '#b8912f',
  sand: '#a89e8a',
}

// is-IS vantar í sum Chromium-smíð; de-DE hefur sömu talnaritvenju (1.234,5)
export const nf = (v, d = 1) =>
  typeof v === 'number' ? v.toLocaleString(['is-IS', 'de-DE'], { maximumFractionDigits: d }) : v

/** Sýnileikavakt: bætir 'in' klasa við þegar stak birtist á skjá. */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/** Teljari sem tikkar upp í markgildi þegar hann birtist á skjá. */
export function useCountUp(target, { duration = 1200, decimals = 0 } = {}) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return
      started.current = true
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(+(target * eased).toFixed(decimals))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      io.disconnect()
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [target, duration, decimals])
  return [ref, val]
}

export function Section({ id, num, kicker, title, lead, children, tone = 'paper' }) {
  const ref = useReveal()
  return (
    <section id={id} className={`scroll-mt-16 ${tone === 'dark' ? 'bg-navy text-white' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div ref={ref} className="reveal">
          <div className="flex items-baseline gap-4">
            {num && <span className={`chapter-num ${tone === 'dark' ? 'text-white/10' : ''}`}>{num}</span>}
            <div>
              <p className="kicker">{kicker}</p>
              <h2 className={`mt-1 font-display text-3xl md:text-4xl font-bold tracking-tight ${tone === 'dark' ? 'text-white' : 'text-navy'}`}>
                {title}
              </h2>
            </div>
          </div>
          {lead && (
            <p className={`mt-5 max-w-3xl text-[15.5px] leading-7 ${tone === 'dark' ? 'text-white/80' : 'text-ink-2'}`}>
              {lead}
            </p>
          )}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

const BADGE_STYLE = {
  MIKIL: 'bg-isred/10 text-isred border-isred/30',
  MIÐLUNGS: 'bg-gold/10 text-gold border-gold/40',
  LÍTIL: 'bg-moss/10 text-moss border-moss/30',
  GRUNNUR: 'bg-eu/10 text-eu border-eu/30',
  STAÐAN: 'bg-navy/10 text-navy border-navy/30',
  FORSENDA: 'bg-navy/10 text-navy border-navy/30',
}
export const BADGE_LABEL = {
  MIKIL: 'Mikil breyting',
  MIÐLUNGS: 'Nokkur breyting',
  LÍTIL: 'Lítil breyting',
  GRUNNUR: 'Grunnstaðan',
  STAÐAN: 'Pólitíska staðan',
  FORSENDA: 'Forsendur',
}
export function Badge({ kind }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${BADGE_STYLE[kind] || BADGE_STYLE.GRUNNUR}`}>
      {BADGE_LABEL[kind] || kind}
    </span>
  )
}
