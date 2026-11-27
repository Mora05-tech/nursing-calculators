# Nursing Calculators | حاسبات التمريض

Open-source nursing formulas in one place, in Arabic and English. A small JavaScript library with no dependencies, plus a phone-first web page that shows each formula and links to its source.

مكتبة صغيرة وصفحة ويب بتتفتح على الموبايل، فيها معادلات التمريض الأساسية بالعربي والإنجليزي، وكل معادلة معاها مصدرها.

> **Disclaimer / تنبيه:** For study and review only. Not medical advice and not a substitute for a prescriber's order, hospital protocol, or independent double-check. Never use this tool alone to decide a patient's treatment. / للدراسة والمراجعة فقط، مش بديل لأمر الطبيب أو بروتوكول المستشفى أو التحقق المزدوج.

## Calculators

| Calculator | Formula | Source |
| --- | --- | --- |
| BMI | kg / m². Categories: <18.5, 18.5-<25, 25-<30, 30+ | [CDC](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html) |
| IV drip rate | gtt/min = mL x gtt/mL / min | [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK430836/) |
| Pump rate | mL/h = mL / hours | [BD](https://www.bd.com/content/dam/bd-assets/na/medication-management-solutions/documents/tip-sheet/Calculating-Flow-Rates.pdf) |
| Weight-based dose | mg = mg/kg x kg | [NCBI Nursing Skills Ch.5](https://www.ncbi.nlm.nih.gov/books/NBK593207/) |
| Volume to give | desired / have x volume on hand | [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK493162/) |
| MAP | (SBP + 2 x DBP) / 3 | [GlobalRPh](https://globalrph.com/medcalcs/mean-arterial-pressure-map/) |
| BSA (Mosteller) | sqrt(cm x kg / 3600) | Mosteller, NEJM 1987;317:1098 |
| Glasgow Coma Scale | E (1-4) + V (1-5) + M (1-6), total 3-15 | [glasgowcomascale.org](https://www.glasgowcomascale.org/what-is-gcs/) |
| Unit conversions | g/mg/mcg, kg/lb (1 lb = 0.45359237 kg), C/F | BIPM, NIST |

## Use

Open `index.html` in a browser. No build step.

```js
const c = require('./src/nursing-calc.js');
c.dripRate(250, 10, 30);   // 83.3 gtt/min
c.bmi(70, 170);            // { value: 24.2, category: 'healthy' }
c.gcs(4, 5, 6);            // { total: 15, notation: 'E4V5M6' }
```

Run the tests: `node test/test.js`

## Contributing

Add a formula with: a unit test, a link to a reliable source (textbook, StatPearls, a guideline), and both Arabic and English labels. Pull requests that change a formula need a source for the change. No patient data in issues, please.

## License

MIT
