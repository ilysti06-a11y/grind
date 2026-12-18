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

// Programme de révision : finir les items restants au plus tard le samedi 26 décembre.
// Ordre : gynéco-obstétrique, puis endoc-nutrition, puis neuro. Tout est relu, même les items déjà cochés « lu ».
// Temps estimé : lecture 3 min par page, QCM Hippocampus = la moitié du temps de lecture de l'item.
// Pour chaque jour : [numéro] = lire tout l'item puis faire les QCM ; [numéro, page de début, page de fin, 1 si les QCM sont ce jour-là].
// null = jour de repos.
const PROG_PAGE = 3, PROG_QCM = 0.5;
// Ancrages : 2h30 chaque jour du programme à partir du 18 déc (une case par jour).
const PROG_ANC = { from: '2026-12-18', min: 150 };
// Refait le 18 déc : aujourd'hui seulement infertilité et IVG (PMA le 19) ; réveillon et Noël sont des journées entières.
const PROGRAMME = {
  '2026-12-16': [[40], [41], [44]],
  '2026-12-17': null,
  '2026-12-18': [[38], [37]],
  '2026-12-19': [[39], [24], [26], [30]],
  '2026-12-20': [[27]],
  '2026-12-21': [[290], [306], [300]],
  '2026-12-22': [[312], [242], [243]],
  '2026-12-23': [[241], [244], [250]],
  '2026-12-24': [[71], [343], [299, 1, 70, 0]],
  '2026-12-25': [[299, 71, 86, 1], [334, 1, 36, 0]],
  '2026-12-26': [[334, 37, 56, 1], [342], [335]],
};
