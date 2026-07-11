import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Charts from './components/Charts.jsx'
import Sectors from './components/Sectors.jsx'
import Derogations from './components/Derogations.jsx'
import Quotes from './components/Quotes.jsx'
import Compare from './components/Compare.jsx'
import Calculator from './components/Calculator.jsx'
import Beyond from './components/Beyond.jsx'
import Verdict from './components/Verdict.jsx'
import News from './components/News.jsx'
import Sources from './components/Sources.jsx'
import DATA from './data/data.json'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Stats />
        <div className="border-y border-hairline bg-paper-2/50"><Charts /></div>
        <Sectors />
        <div className="border-y border-hairline bg-paper-2/50"><Derogations /></div>
        <Quotes />
        <div className="border-y border-hairline bg-paper-2/50"><Compare /></div>
        <Calculator />
        <div className="border-y border-hairline bg-paper-2/50"><Beyond /></div>
        <Verdict />
        <News />
        <div className="border-t border-hairline bg-paper-2/50"><Sources /></div>
      </main>
      <footer className="border-t border-hairline bg-navy text-white/70">
        <div className="mx-auto max-w-6xl px-5 py-10 text-[13px] leading-6">
          <p className="font-display text-[15px] font-bold text-white">Aðferðafræði</p>
          <p className="mt-2 max-w-3xl">
            Greiningin var unnin í júlí 2026 með kerfisbundinni leit í frumheimildum: Hagstofu Íslands,
            Seðlabanka Íslands, Eurostat, OECD, ECB, EFTA, Alþingi og framkvæmdastjórn ESB. Fimmtán svið
            voru rannsökuð sjálfstætt og {DATA.meta.nVerified} mikilvægustu tölulegu fullyrðingarnar sannreyndar af
            óháðum yfirferðaraðilum sem reyndu beinlínis að hrekja þær — tvær reyndust rangar og voru
            leiðréttar fyrir birtingu. Fréttavaktin uppfærist sjálfvirkt daglega.
          </p>
          <p className="mt-4 max-w-3xl text-white/50">
            Síðan er hvorki gefin út af stjórnvöldum né hagsmunasamtökum. Matið er rökstudd niðurstaða
            byggð á framangreindum gögnum — kjósendur eru hvattir til að skoða rökin sjálfir og komast að
            eigin niðurstöðu 29. ágúst 2026. Fylgigögn: island-esb-skyrsla.pdf, island-esb-greining.xlsx
            og data/csv/.
          </p>
        </div>
      </footer>
    </>
  )
}
