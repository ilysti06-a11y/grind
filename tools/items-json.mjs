// Régénère items.json (lu par le widget iPhone « Mes items ») à partir de data.js.
// Usage : node tools/items-json.mjs
// Format : {mats:[{id, n, items:[[numéro, intitulé, lu 0/1, QCM 0/1, titre court?]]}]}
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const dir = new URL("..", import.meta.url);
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(readFileSync(new URL("data.js", dir), "utf8") + "\n;this.MATIERES = MATIERES;", sandbox);

// Titres courts pour le widget (2 lignes). Les intitulés de 32 caractères ou moins restent tels quels.
const SHORT = {
  109: "Marche et équilibre", 131: "Marche et équilibre du sujet âgé", 91: "Déficit neurologique récent", 340: "AVC", 343: "Confusion, trouble de conscience",
  100: "Céphalée aiguë et chronique", 99: "Migraine, algies de la face", 92: "Déficit moteur ou sensitif", 95: "Radiculalgie, syndrome canalaire", 97: "Syndrome de Guillain-Barré",
  105: "Épilepsie", 110: "Troubles du sommeil", 93: "Compression médullaire", 335: "Traumatisme cranio-facial", 342: "Malaise, perte de connaissance",
  334: "Traumatisme du rachis et crânien", 219: "Hémochromatose", 224: "HTA endocrinienne", 240: "Hypoglycémie", 241: "Goitre et nodules thyroïdiens",
  245: "Insuffisance surrénale", 247: "Diabète de types 1 et 2", 248: "Prévention par la nutrition", 249: "Mode de vie : alimentation, sport", 256: "Nutrition du sportif",
  254: "Nutrition de la femme enceinte", 253: "Obésité", 71: "Troubles alimentaires (TCA)", 222: "Risque cardiovasculaire", 250: "Dénutrition", 252: "Nutrition du sujet âgé",
  35: "Cycle menstruel, métrorragies", 43: "Hémorragie génitale", 124: "Ménopause, IOP, andropause", 44: "Tuméfaction pelvienne", 300: "Tumeurs de l'utérus",
  290: "Cancers : épidémiologie, dépistage", 37: "Interruption de grossesse (IVG)", 24: "Complications de la grossesse", 26: "Douleur abdominale et grossesse",
  27: "Prévention des risques fœtaux", 28: "Infection urinaire et grossesse", 30: "Prématurité et RCIU", 344: "Pré-éclampsie", 31: "Accouchement et suites normales",
  29: "Maternité et risques au travail",
};

const out = {
  v: 1, exam: "2027-01-07", app: "https://ilysti06-a11y.github.io/grind/",
  mats: sandbox.MATIERES.map((m) => ({
    id: m.id, n: m.n,
    items: m.secs.flatMap((s) => s.items).map((i) => {
      const row = [i[0], i[1], i[3] ? 1 : 0, i[4] ? 1 : 0];
      if (SHORT[i[0]]) row.push(SHORT[i[0]]);
      else if (i[1].length > 32) console.warn("Titre long sans titre court : " + i[0] + " " + i[1]);
      return row;
    }),
  })),
};
writeFileSync(new URL("items.json", dir), JSON.stringify(out));
console.log("items.json : " + out.mats.map((m) => m.id + " " + m.items.length).join(", "));
