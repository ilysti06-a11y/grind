// Données d'Ilyes : items du S1 (4e année) et Biopass S2.
// Repris du Google Sheet « Révisions S1 – Items à apprendre » (état au 27 nov 2026).
// Après une modification des items ici, régénérer items.json (lu par le widget iPhone) : node tools/items-json.mjs

// [numéro, intitulé, pages, lu, questions Hippocampus faites, note]
const MATIERES = [
  { id: 'neuro', n: 'Neurologie & neurochirurgie', c: 'var(--neuro)', secs: [
    { n: 'Neurologie', items: [
      [106,'Maladie de Parkinson',12,1,1],
      [107,'Mouvements anormaux',14,1,1],
      [109,"Troubles de la marche et de l'équilibre",12,1,1],
      [131,"Troubles de la marche et de l'équilibre chez le sujet âgé (voir 109)",11,1,1],
      [91,'Déficit neurologique récent (voir 340)',13,1,1],
      [340,'Accidents vasculaires cérébraux (AVC)',39,1,1],
      [108,'Confusion, démences',10,1,1],
      [132,'Troubles cognitifs du sujet âgé',10,1,1],
      [343,"État confusionnel et trouble de conscience chez l'adulte et l'enfant",7,1,0,"ça parle d'engagements et tout"],
      [100,"Céphalée inhabituelle aiguë et chronique chez l'adulte et l'enfant",19,1,1],
      [99,'Migraine, névralgie du trijumeau et algies de la face',30,0,0],
      [101,'Paralysie faciale',10,1,1],
      [92,'Déficit moteur et/ou sensitif des membres',20,1,1],
      [95,'Radiculalgie et syndrome canalaire',28,1,1],
      [96,'Neuropathies périphériques',22,1,1],
      [97,'Polyradiculonévrite aiguë inflammatoire (Guillain-Barré)',7,1,1],
      [98,'Myasthénie',12,1,1],
      [104,'Sclérose en plaques',12,1,1],
      [105,"Épilepsie de l'enfant et de l'adulte",20,1,1],
      [110,"Troubles du sommeil de l'enfant et de l'adulte",30,1,1],
      [102,'Diplopie',15,1,1],
      [103,'Vertige',16,0,0],
    ]},
    { n: 'Neurochirurgie', items: [
      [93,'Compression médullaire non traumatique et syndrome de la queue de cheval',52,0,0],
      [335,'Traumatisme cranio-facial : orientation diagnostique et conduite à tenir',12,0,0],
      [299,'Tumeurs intracrâniennes',86,0,0],
      [341,'Hémorragie méningée',26,1,1],
      [342,"Malaise, perte de connaissance, crise convulsive chez l'adulte (voir 105)",18,0,0],
      [334,'Traumatisé du rachis, traumatisme crânien : prise en charge immédiate',56,0,0],
    ]},
  ]},
  { id: 'endoc', n: 'Endocrinologie & nutrition', c: 'var(--endoc)', secs: [
    { n: 'Endocrinologie', items: [
      [219,'Pathologie du fer : hémochromatose',14,0,0],
      [224,"HTA de l'adulte : causes endocriniennes",10,0,0],
      [240,"Hypoglycémie chez l'adulte et l'enfant",9,1,1],
      [241,'Goitre, nodules et cancers thyroïdiens',17,0,0],
      [242,'Hyperthyroïdie',20,0,0],
      [243,'Hypothyroïdie',16,0,0],
      [244,'Adénome hypophysaire',30,0,0],
      [245,"Insuffisance surrénale chez l'adulte et l'enfant",20,0,0],
      [246,'Gynécomastie',9,0,0],
      [247,'Diabète sucré de types 1 et 2 et complications',81,1,1],
      [268,'Hypercalcémie',17,0,0],
    ]},
    { n: 'Nutrition', items: [
      [248,"Prévention primaire par la nutrition chez l'adulte et l'enfant",16,1,1],
      [249,'Modifications thérapeutiques du mode de vie : alimentation et activité physique',11,0,1],
      [256,'Aptitude au sport et besoins nutritionnels du sportif',13,0,0],
      [254,'Besoins nutritionnels de la femme enceinte',9,1,0],
      [253,"Obésité de l'enfant et de l'adulte",24,1,0],
      [71,"Troubles des conduites alimentaires chez l'adolescent et l'adulte",12,0,0],
      [223,'Dyslipidémies',15,1,0],
      [222,'Facteurs de risque cardiovasculaire et prévention',14,1,0],
      [251,'Amaigrissement à tous les âges',0,1,0],
      [250,"Dénutrition chez l'adulte et l'enfant",22,1,0],
      [252,'Troubles nutritionnels chez le sujet âgé',11,0,0],
    ]},
  ]},
  { id: 'gyn', n: 'Gynécologie-obstétrique', c: 'var(--gyn)', secs: [
    { n: 'Gynécologie', items: [
      [35,'Anomalies du cycle menstruel, métrorragies',5,1,0],
      [43,'Hémorragie génitale chez la femme',4,1,0],
      [42,'Aménorrhée',14,0,0],
      [124,'Ménopause, insuffisance ovarienne prématurée, andropause',19,0,0],
      [25,'Grossesse extra-utérine',10,1,0],
      [40,'Algies pelviennes chez la femme',9,1,0],
      [41,'Endométriose',12,1,0],
      [44,'Tuméfaction pelvienne chez la femme',12,0,0],
      [300,'Tumeurs du col utérin et du corps utérin',37,0,0],
      [290,'Cancers : épidémiologie, facteurs de risque, prévention et dépistage',16,0,0],
      [306,"Tumeurs de l'ovaire",17,0,0],
      [312,'Tumeurs du sein',29,0,0],
      [36,'Contraception',14,1,0],
      [37,'Interruption volontaire de grossesse',14,0,0],
      [38,'Infertilité du couple',14,1,0],
      [39,'PMA',12,1,0],
    ]},
    { n: 'Obstétrique', items: [
      [24,'Principales complications de la grossesse',31,1,0],
      [26,'Douleur abdominale aiguë chez une femme enceinte',8,0,0],
      [27,'Prévention des risques fœtaux : infections, médicaments, toxiques, irradiation',67,1,0],
      [28,'Infection urinaire au cours de la grossesse',10,1,1],
      [30,'Prématurité et retard de croissance intra-utérin',15,0,0],
      [255,'Diabète gestationnel',13,1,1],
      [344,"Prise en charge d'une patiente atteinte de pré-éclampsie",10,1,1],
      [23,'Grossesse normale',22,1,0],
      [31,'Accouchement normal et suites normales',28,1,0],
      [33,'Allaitement maternel',19,1,0],
      [34,'Suites de couches pathologiques',8,1,1],
      [29,'Principaux risques professionnels pour la maternité',18,1,0],
    ]},
  ]},
];

// Biopass S2 : f = parties de fiche (true = déjà faite proprement sur tablette)
const S2 = [
  {subj:'Biophysique', items:[
    {id:'oem',   n:'OEM et propagation de la lumière', g:'Optique géométrique', f:[false]},
    {id:'mir',   n:'Miroirs',              g:'Optique géométrique', f:[false]},
    {id:'diop',  n:'Dioptres',             g:'Optique géométrique', f:[false]},
    {id:'lent',  n:'Lentilles',            g:'Optique géométrique', f:[true]},
    {id:'instr', n:'Instruments optiques', g:'Optique géométrique', f:[true]},
    {id:'ondu',  n:'Optique ondulatoire',  h:'2 parties', f:[true,true]},
    {id:'spec',  n:'Spectroscopie optique', h:'2 parties', f:[true,true]},
    {id:'rmn',   n:'RMN',                  f:[true]},
    {id:'huglo', n:'Radioactivité Huglo',  f:[true]},
    {id:'semah', n:'Radioactivité Semah', h:'6 parties', f:[true,true,true,true,true,true]},
  ]},
  {subj:'Biostatistiques', items:[
    {id:'proba', n:'Probabilités',          f:[true]},
    {id:'va',    n:'Variables aléatoires',  f:[false]},
    {id:'desc',  n:'Analyses descriptives', f:[false]},
    {id:'ic',    n:'Estimation IC',         f:[false]},
    {id:'gtest', n:'Généralités sur les tests paramétriques', f:[true]},
    {id:'ot',    n:'Observé / Théorique',   f:[false]},
    {id:'oo',    n:'Observé / Observé',     f:[false]},
    {id:'khi2',  n:'Khi2',                  f:[true]},
    {id:'appar', n:'Tests en séries appariées', f:[false]},
    {id:'correl',n:'Corrélation-Régression',f:[true]},
    {id:'diag',  n:'Tests diagnostiques',   f:[true]},
    {id:'conc',  n:'Concordance', h:'2 parties', f:[false,true]},
    {id:'surv',  n:'Survie',                f:[false]},
    {id:'epid',  n:'Épidémiologie',         f:[false]},
  ]},
];

// Programme de révision : finir les items restants au plus tard le mardi 5 janvier, puis toutes les annales le 6.
// Ordre : gynéco-obstétrique, puis endoc-nutrition, puis neuro. Tout est relu, même les items déjà cochés « lu ».
// Temps estimé : lecture 3 min par page, QCM Hippocampus = la moitié du temps de lecture de l'item.
// Pour chaque jour : [numéro] = tout l'item, validé ce jour-là ; [numéro, page de début, page de fin, 1 si c'est la dernière partie (l'item se valide ce jour-là)].
// null = jour de repos.
const PROG_PAGE = 3, PROG_QCM = 0.5;
// Ancrages : une case par jour du programme. Durée (min) à partir de chaque date.
const PROG_ANC = { '2026-12-18': 150, '2026-12-19': 360, '2026-12-20': 240 };
// Refait le 19 déc. au soir : ce jour-là, que des ancrages (6h). Reprise le 20, fin le samedi 2 janv.,
// environ 3h d'items par jour + 4h d'ancrages.
// Refait le 25 déc. : le 27 (prévu les 22-23) et le 300 (prévu le 24) n'étaient pas faits. Le 25 = seulement le 300 ;
// 27, 312 et 71 sont répartis du 26 au 28, le reste est décalé (environ 4h à 4h30 d'items par jour, fin toujours le 2 janv.).
// Refait le 29 déc. : mardi 29 = finir la gynéco (312 et 27), mercredi 30 = finir la nutrition,
// jeudi 31 = finir l'endoc, vendredi 1er et samedi 2 = finir la neuro et la neurochir.
// Le 27 garde ses deux parties : la 1re partie déjà cochée le reste.
// Refait le 31 déc. : jeudi 31 = hypothyroïdie, hyperthyroïdie, cancers (épidémiologie, facteurs de risque) ;
// vendredi 1er = adénome hypophysaire, goitre-nodules-cancers thyroïdiens ; samedi 2 = trauma cranio-facial,
// malaise-PC-crise convulsive, état confusionnel ; dimanche 3 = garde ; lundi 4 = trauma rachis-crânien ;
// mardi 5 = tumeurs intracrâniennes ; mercredi 6 = toutes les annales (neuro, endoc, gynéco). Fin du programme le 6.
// Depuis le 31 déc., l'appli n'affiche plus le programme jour par jour : une seule liste « D'aujourd'hui au 6 janvier »
// avec tous les items du programme pas encore validés et toutes les annales. Les jours ci-dessous servent de liste.
const PROG_FIN = '2027-01-06';
// Un texte à la place de la liste = journée sans rien (gardes du 27 déc. et du 3 janv.).
// { id, t, m } dans une liste = une tâche qui n'est pas un item (annales), avec sa propre case.
const PROGRAMME = {
  '2026-12-16': [[40], [41], [44]],
  '2026-12-17': null,
  '2026-12-18': [[38], [37]],
  '2026-12-19': [],
  // gynéco-obstétrique jusqu'au 28 (puis TCA ce jour-là)
  '2026-12-20': [[39], [24]],
  '2026-12-21': [[26], [30]],
  '2026-12-22': [[306]],
  '2026-12-23': [],
  '2026-12-24': [],
  '2026-12-25': [[300]],
  '2026-12-26': [],
  '2026-12-27': 'Garde',
  '2026-12-28': [],
  // mardi : finir la gynéco-obstétrique
  '2026-12-29': [[312], [27, 1, 40, 0], [27, 41, 67, 1]],
  // mercredi : finir la nutrition
  '2026-12-30': [[71], [250]],
  // jeudi : thyroïde et cancers (le 290 était prévu le 21)
  '2026-12-31': [[243], [242], [290]],
  // vendredi : hypophyse et thyroïde
  '2027-01-01': [[244], [241]],
  // samedi : neuro et neurochirurgie
  '2027-01-02': [[335], [342], [343]],
  '2027-01-03': 'Garde',
  // lundi
  '2027-01-04': [[334]],
  // mardi
  '2027-01-05': [[299]],
  // mercredi : toutes les annales (le jeudi 7, jour du partiel, est retiré du programme)
  '2027-01-06': [{ id: 'ann-neuro', t: 'Annales de neurologie', m: 'neuro' }, { id: 'ann-endoc', t: "Annales d'endocrinologie", m: 'endoc' }, { id: 'ann-gyn', t: 'Annales de gynécologie', m: 'gyn' }],
};

// En plus, hors planning : une case par chapitre, à faire quand tu veux. Ne compte ni dans le programme ni dans les items validés.
// Pour chaque ligne : [identifiant de la case, numéro(s) d'item EDN, intitulé].
const EN_PLUS = [
  { m: 'neuro', h: 'Neurologie', l: [
    ['alcool', '76', "Alcool"],
    ['vih-herpes', '169 · 168', "Atteinte neurologique du VIH et de l'herpès"],
    ['coma', '336', "Coma non traumatique de l'adulte"],
  ]},
  { m: 'endoc', h: 'Endocrinologie & nutrition', l: [
    ['osteo', '128', "Ostéopathie fragilisante"],
    ['tne-pancreas', '308', "Tumeur neuroendocrine du pancréas"],
  ]},
];
