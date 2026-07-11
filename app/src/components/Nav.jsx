import { useEffect, useState } from 'react'

const LINKS = [
  ['hnotskurn', 'Í hnotskurn'],
  ['tolur', 'Tölurnar'],
  ['svid', 'Sviðin'],
  ['undanthagur', 'Undanþágur'],
  ['raddir', 'Raddirnar'],
  ['breytist', 'Hvað breytist?'],
  ['reiknivel', 'Reiknivél'],
  ['handan', 'Gildin'],
  ['mat', 'Matið'],
  ['frettir', 'Fréttavakt'],
  ['heimildir', 'Heimildir'],
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setProgress(h.scrollTop / (h.scrollHeight - h.clientHeight))
      let cur = ''
      for (const [id] of LINKS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 120) cur = id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur">
      <div className="h-0.5 bg-hairline/50">
        <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 py-0 whitespace-nowrap [scrollbar-width:none]">
        <a href="#" className="mr-3 shrink-0 py-3 font-display text-[15px] font-bold text-navy">
          Ísland <span className="text-gold">×</span> ESB
        </a>
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={`shrink-0 border-b-2 px-2.5 py-3 text-[13px] font-medium transition-colors ${
              active === id
                ? 'border-isred text-navy'
                : 'border-transparent text-ink-2 hover:border-hairline hover:text-navy'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
