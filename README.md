# Á Ísland að ganga í Evrópusambandið?

Gagnadrifin greining unnin í júlí 2026, fyrir þjóðaratkvæðagreiðsluna 29. ágúst 2026
um framhald aðildarviðræðna við ESB. **Vefurinn uppfærist sjálfkrafa daglega.**

## Vefurinn (aðalskjalið)

**`vefur/index.html`** — opnast beint í hvaða vafra sem er (ein skrá, engin nettenging
nauðsynleg). React + Tailwind, byggt úr `app/`:

- Niðurtalning að kjördegi og lykiltölur með teljurum
- 10 gagnvirk myndrit (flipar, fela/sýna línur, vísbendingar)
- Sviðin 12 — síanleg spjöld með rökum með/á móti og staðreyndum með heimildaslóðum
- **Undanþágur** — lagagreining og 15 fordæmi úr aðildarsamningum (síanleg: varanlegt /
  tímabundið / hafnað), byggt á frumheimildum á EUR-Lex
- **Raddirnar** — 28 sannreynd ummæli ráðamanna ESB og íslenskra þingmanna, síanleg
  eftir uppruna og afstöðu
- Samanburðartafla EES vs. aðild („sýna aðeins það sem breytist“)
- Lánareiknivél, rökstutt mat í 7 liðum, tímalína
- **Fréttavaktin** — uppfærist sjálfkrafa daglega kl. 7:37 (skipulögð keyrsla
  `island-esb-frettavakt` skrifar `vefur/news.js`; engin endursmíði þarf)
- Leitarbær heimildaskrá (297 færslur)

Þróun: `cd app && npm install && npm run dev` — smíði: `npm run build` (skrifar í `vefur/`).

## Önnur skjöl

| Skrá | Lýsing |
|---|---|
| **island-esb-skyrsla.pdf** | Ítarleg skýrsla (34 bls.): efnisyfirlit, 16 kaflar, 10 myndrit, heimildaskrá |
| **island-esb-greining.xlsx** | Excel-vinnubók: lykiltölur, gagnaraðir, myndrit, formúlur |
| **island-og-esb.html** | Eldri einskrár-útgáfa vefsins (haldið til haga) |
| **data/csv/** | 43 gagnaraðir á CSV; `heimildir.csv` (262 heimildir án tvítekninga); `lykilstadreyndir.csv` |
| **data/research/** | Hrá rannsóknargögn: 15 JSON-skrár (12 svið + undanþágur + raddir ESB + raddir Alþingis) |
| **data/sannreyning.csv** | Gagnsæisskrá: allar 40 sannreyndu fullyrðingarnar með niðurstöðu |

## Aðferðafræði

Fimmtán svið voru rannsökuð sjálfstætt með leit í frumheimildum (Hagstofa Íslands,
Seðlabanki Íslands, Eurostat, OECD, ECB, EFTA, Alþingi, framkvæmdastjórn ESB, EUR-Lex).
**40 lykilfullyrðingar voru sannreyndar af óháðum yfirferðaraðilum sem reyndu að hrekja
þær: 38 stóðust, 2 reyndust rangar og voru leiðréttar fyrir birtingu** (matvælaverðs-
vísitalan 143,9 ekki 161,7; ESB-gerðir 2024 voru 557 ekki 904). Öll ummæli í
„Röddunum“ eru úr heimildum sem voru sannreyndar sérstaklega — engin tilbúin ummæli.

Lykilniðurstaða undanþágurannsóknarinnar: aðildarsamningar hafa stöðu frumréttar ESB og
varanlegar sérlausnir eru til í fordæmum (142. gr. 1994 um norðurslóðalandbúnað,
Álandseyjabókunin, sumarhúsabókun Dana, fasteignabókun Möltu) — en **ekkert fordæmi er um
varanlega undanþágu frá grunnkerfi sameiginlegu fiskveiðistefnunnar**; Noregur fékk aðeins
tímabundnar lausnir 1972 og 1994 og hafnaði aðild í bæði skiptin. Raunhæfasta leið Íslands
er sérlausn *innan* kerfisins, fest í aðildarsamningnum sjálfum.
