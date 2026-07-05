// Ritstjórnarefni: samanburðartafla, tímalína, matið og lykiltölur.
// Allar tölur eiga sér heimild í data/research/*.json og heimildaskránni.

export const STATS = [
  { value: 7.75, suffix: '%', decimals: 2, label: 'Stýrivextir á Íslandi', sub: 'á móti 2,25% hjá Seðlabanka Evrópu', tone: 'is' },
  { value: 9.19, suffix: '%', decimals: 2, label: 'Óverðtryggðir íbúðalánavextir', sub: 'á móti ~3,5% á evrusvæðinu', tone: 'is' },
  { value: 61.7, suffix: '%', decimals: 1, label: 'Verðlag yfir ESB-meðaltali', sub: 'einkaneysla 2024 — matur +43,9%', tone: 'is' },
  { value: 77, suffix: '%', decimals: 0, label: 'Vöruútflutnings til EES-ríkja', sub: 'markaðurinn er þegar opinn', tone: 'eu' },
  { value: 557, suffix: '', decimals: 0, label: 'ESB-gerðir uppteknar 2024', sub: 'án atkvæðisréttar Íslands', tone: 'eu' },
  { value: 7, prefix: '2–', suffix: ' ma.kr.', decimals: 0, label: 'Hrein viðbótarbyrði á ári', sub: 'innan við ½% af útgjöldum ríkisins', tone: 'moss' },
  { value: 31, suffix: '%', decimals: 0, label: 'Hlynnt aðild (mars 2026)', sub: '46% andvíg — Maskína', tone: 'navy' },
  { value: 53, suffix: '%', decimals: 0, label: 'Ætla að segja já 29. ágúst', sub: 'af þeim sem taka afstöðu', tone: 'navy' },
]

export const COMPARE = [
  { k: 'Innri markaðurinn', now: 'Fullur aðgangur í gegnum EES frá 1994', then: 'Óbreytt', same: true },
  { k: 'Ferðafrelsi og landamæri', now: 'Schengen-aðild frá 2001', then: 'Óbreytt', same: true },
  { k: 'Rannsóknir og menntun', now: 'Full þátttaka í Horizon og Erasmus+ gegn greiðslu (~4 ma.kr./ári)', then: 'Óbreytt efnislega — greiðslur inni í ESB-framlagi', same: true },
  { k: 'Löggjöf', now: '500–650 gerðir teknar upp á ári án atkvæðisréttar', then: 'Atkvæðisréttur í ráðherraráði, ~6 þingmenn af 720, fulltrúi í framkvæmdastjórn', same: false },
  { k: 'Tollar og viðskiptastefna', now: '~90% sjávarafurða tollfrjáls; sjálfstæð tollstefna, fríverslun við Kína', then: 'Fullt tollfrelsi innan ESB — sameiginleg tollskrá, úrsögn úr samningum EFTA', same: false },
  { k: 'Gjaldmiðill', now: 'Króna; engin leið að evru', then: 'Skuldbinding um evru þegar skilyrði nást — líklega mörg ár', same: false },
  { k: 'Sjávarútvegur', now: 'Alfarið á forræði Íslands', then: 'Undir sameiginlegu sjávarútvegsstefnunni; veiðireynslan ver kvótahlutdeild', same: false },
  { k: 'Landbúnaður', now: 'Búvörusamningar og tollvernd', then: 'CAP-greiðslur í stað tollverndar; norðurslóðastuðningur samningsatriði', same: false },
  { k: 'Orkuauðlindir', now: 'Orkulöggjöf ESB gildir gegnum EES; auðlindir á forræði Íslands', then: 'Efnislega svipað; 194. gr. sáttmálans ver forræði yfir auðlindum', same: true },
  { k: 'Framlög', now: '~8 ma.kr./ári vegna EES', then: 'Nettó ~10–15 ma.kr./ári; hrein viðbót ~2–7 ma.kr./ári', same: false },
  { k: 'Hvalveiðar', now: 'Leyfðar samkvæmt íslenskum lögum', then: 'Legðust af (vistgerðatilskipun ESB)', same: false },
  { k: 'Öryggis- og varnarmál', now: 'NATO (1949), varnarsamningur við BNA (1951), óbindandi ESB-yfirlýsing (2026)', then: 'NATO óbreytt; við bætist aðstoðarskylda ESB (42. gr. 7. mgr.)', same: false },
  { k: 'Stjórnarskráin', now: 'Óbreytt; ekkert framsalsákvæði', then: 'Krefst stjórnarskrárbreytingar: tvö þing með kosningum á milli', same: false },
]

export const TIMELINE = [
  { when: '29. ágúst 2026', what: 'Þjóðaratkvæðagreiðsla um að hefja viðræður á ný', detail: 'Kannanir sýna nauman meirihluta fyrir já (52–53% af þeim sem taka afstöðu).' },
  { when: '2027–2029', what: 'Aðildarviðræður', detail: '27 af 35 köflum voru þegar opnaðir 2010–2013 — en sjávarútvegur og landbúnaður aldrei. Hvert skref krefst einróma samþykkis 27 ríkja.' },
  { when: 'Samhliða', what: 'Stjórnarskrárbreyting', detail: 'Framsal ríkisvalds krefst samþykkis tveggja þinga með alþingiskosningum á milli (79. gr.).' },
  { when: '~2029–2030', what: 'Önnur þjóðaratkvæðagreiðsla — um samninginn sjálfan', detail: 'Þjóðin á lokaorðið. Opinberar sviðsmyndir gera ráð fyrir samningi um 2029.' },
  { when: '2031–2032', what: 'Formleg aðild í fyrsta lagi', detail: 'Samkvæmt opinberum sviðsmyndum; utanríkisráðherra hefur nefnt 2028 sem bjartsýnustu leið.' },
  { when: '+2–4 ár', what: 'ERM II og Maastricht-skilyrðin', detail: 'Ísland uppfyllir í dag hvorki verðbólgu- né vaxtaskilyrðið.' },
  { when: '~2034–2036', what: 'Fyrsti raunhæfi möguleiki á evru', detail: 'Stærsti efnahagslegi ávinningurinn kæmi um áratug eftir atkvæðagreiðsluna 2026.' },
]

export const VERDICT = {
  headline: 'Já, með skilyrðum',
  intro: 'Rökin með og á móti eru raunveruleg beggja vegna — þetta er ekki einfalt reikningsdæmi. En þegar gögn tólf sviða eru vegin saman hallast matið að því að skynsamlegast sé að klára aðildarviðræður og leggja fullbúinn samning í dóm þjóðarinnar. Náist viðunandi niðurstaða um sjávarútveginn og landbúnaðinn vega efnahagsrökin fyrir aðild þyngra en rökin á móti.',
  points: [
    { t: 'Stærsti ávinningurinn er fjármagnskostnaðurinn — og hann lendir hjá heimilunum', d: 'Vaxtamunurinn við evrusvæðið (5,5 prósentustig á stýrivöxtum, um 5,7 á íbúðalánum) er dýrasti fylgifiskur krónunnar: um 2,3 m.kr. á ári fyrir heimili með 40 m.kr. lán. Verðbólga hefur verið 4,1% á ári að meðaltali á móti 2,4% á evrusvæðinu í áratug. Mann-skýrslan (maí 2026) mat kostnað krónunnar líklega meiri en ábatann. En ávinningurinn næst aðeins með evru — og hún er um áratug í burtu.' },
    { t: 'Fyrir útflutningsgreinarnar er aðild að mestu hlutlaus', d: 'Ferðaþjónustan, orkan, stóriðjan og tæknigeirinn hafa þegar það sem þau þurfa í gegnum EES. Tækni- og hugverkaiðnaður óx fram úr sjávarútvegi 2025 án aðildar. Tollabandalagið er tvíbent: Kína-samningurinn tapaðist (2,8% útflutnings) en tollastríðið 2025 sýndi að Ísland eitt á báti fékk 15% Bandaríkjatoll án samnings meðan ESB samdi um þak.' },
    { t: 'Sjávarútvegurinn er raunveruleg fórn — en minni en hún var', d: 'Formlegt vald yfir heildarafla færðist til ráðherraráðsins; veiðireynslureglan myndi líklega verja kvótann í reynd en er ekki meitluð í stein. Þetta er þyngsta röksemdin gegn aðild. Á móti: greinin er nú 6,7% af landsframleiðslu, beinn tollasparnaður lítill, og fordæmi eru fyrir varanlegum sérlausnum í aðildarsamningum. Niðurstaða þessa kafla á að ráða úrslitum um samninginn.' },
    { t: 'Landbúnaðurinn þarf tryggingar, ekki neitunarvald', d: 'Neytendur myndu hagnast (matur 44–55% dýrari en í ESB; finnska fordæmið sýnir 11% verðlækkun) en bændur tækju höggið. Finnland samdi um varanlegan norðurslóðastuðning 1995 — það fordæmi, ásamt vernd fyrir sjúkdómastöðu búfjár, þarf að vera ófrávíkjanleg krafa.' },
    { t: 'Kostnaðurinn er lítill; lýðræðisrökin vega þungt', d: 'Hrein viðbótarbyrði ríkissjóðs er metin 2–7 ma.kr. á ári — minna en hálft prósent af útgjöldum ríkisins. Ísland tók upp 557 ESB-gerðir árið 2024 án atkvæðisréttar. Að lúta reglum sem aðrir setja er lakasta fyrirkomulagið til lengdar.' },
    { t: 'Öryggisrökin hafa snúist aðildinni í vil', d: 'NATO og varnarsamningurinn við Bandaríkin haldast óbreytt — en í heimi þar sem síður má treysta á Washington (Grænlandsdeilan, janúar 2026) bætir aðstoðarskylda ESB og aðkoma að varnaruppbyggingu Evrópu við öryggisneti sem EES veitir ekki.' },
    { t: 'Ferlið sjálft er rétt hannað — nýtum það', d: 'Atkvæðagreiðslan 29. ágúst snýst ekki um aðild heldur um að klára viðræður og sjá samninginn. Þjóðin fær lokaorðið í annarri atkvæðagreiðslu og stjórnarskrárbreyting krefst þingkosninga í millitíðinni. Að hafna viðræðum er að hafna upplýsingum.' },
  ],
  caveat: 'Þetta mat hvílir á gildismati sem gögnin ein skera ekki úr um: hve mikils virði formlegt fullveldi yfir auðlindastjórn er á móti lægri vöxtum heimila; hve mikla áhættu má taka með byggðir; hve mikið traust má leggja á sérlausnir í aðildarsamningi. Fólk sem vegur þessi atriði öðruvísi kemst heiðarlega að annarri niðurstöðu á sömu gögnum. Náist ekki viðunandi sjávarútvegslausn — eða reynist evruleiðin ófær — veikjast efnahagsrökin verulega, og þá væri rétt að fella samninginn í seinni atkvæðagreiðslunni.',
}

export const CHART_TABS = [
  { key: 'vextir', label: 'Stýrivextir', type: 'line', src: 'Seðlabanki Íslands; ECB (innlánsvextir). Árslok; 2026 = júlí.' },
  { key: 'verdbolga', label: 'Verðbólga', type: 'line', src: 'Hagstofa Íslands (VNV); Eurostat (HICP). Ársmeðaltöl; 2026 = maí/júní.' },
  { key: 'ibudavextir', label: 'Íbúðalán', type: 'bar', src: 'Arion banki/Vísir (mars 2026); ECB (maí 2026). Við verðtryggða vexti bætast verðbætur.' },
  { key: 'verdlag', label: 'Verðlag', type: 'bar', src: 'Eurostat prc_ppp_ind (einkaneysla í heild, E011). Matur á Íslandi: 143,9.' },
  { key: 'pse', label: 'Landbúnaður', type: 'line', src: 'OECD, Producer Support Estimate. OECD-meðaltal 2024: 14,0%.' },
  { key: 'utflutningur', label: 'Útflutningur', type: 'line', src: 'Hagstofa Íslands. Ferðaþjónusta 2025: 628 ma.kr.; tækni og hugverk: 369 ma.kr.' },
  { key: 'ferdamenn', label: 'Ferðamenn', type: 'line', src: 'Ferðamálastofa / Isavia. Hrunið 2020 sýnir högg sem krónan dempaði.' },
  { key: 'gengi', label: 'Gengi', type: 'line', src: 'Seðlabanki Íslands / ECB viðmiðunargengi. Sveiflan 2017–2020 var 28%.' },
  { key: 'kannanir', label: 'Kannanir', type: 'line', src: 'Maskína (okt. 2024 fyrir Evrópuhreyfinguna; 2025–2026 fyrir utanríkisráðuneytið).' },
  { key: 'vidskipti', label: 'Viðskiptalönd', type: 'bar', src: 'Hagstofa Íslands (UTA06003). ESB-27 tekur við 2/3; með EES um 77%.' },
]
