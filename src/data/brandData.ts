export type ColorRole = 'principale' | 'annexe' | 'reserve';

export interface BrandColor {
  id: string;
  name: string;
  hex: string;
  rgb: string;
  role: ColorRole;
  mood: string;
  usage: string;
}

export const BRAND_COLORS: BrandColor[] = [
  {
    id: 'cerise-noire',
    name: 'Cerise noire',
    hex: '#720D35',
    rgb: '114, 13, 53',
    role: 'principale',
    mood: 'Profondeur & stature',
    usage: 'Couleur d’ancrage statutaire, couvertures éditoriales, titres principaux et fonds profonds.',
  },
  {
    id: 'bleu-saphir',
    name: 'Bleu saphir',
    hex: '#163D8C',
    rgb: '22, 61, 140',
    role: 'principale',
    mood: 'Clarté & stratégie',
    usage: 'Publications sociales affirmées, encres de contraste et respiration froide Deep Winter.',
  },
  {
    id: 'emeraude',
    name: 'Émeraude',
    hex: '#00745F',
    rgb: '0, 116, 95',
    role: 'principale',
    mood: 'Ancrage & vitalité',
    usage: 'Mots clés italiques éditoriaux, univers Olive, damiers et rayures de marque.',
  },
  {
    id: 'framboise',
    name: 'Framboise',
    hex: '#D42F70',
    rgb: '212, 47, 112',
    role: 'principale',
    mood: 'Audace & énergie',
    usage: 'Énergie Cherry, touches rétro-girly assumées, cartes sociales et fruits contrastés.',
  },
  {
    id: 'prune-royale',
    name: 'Prune royale',
    hex: '#512A72',
    rgb: '81, 42, 114',
    role: 'annexe',
    mood: 'Élégance singulière',
    usage: 'Supports premium (cartes de visite), écrin idéal pour les accents Rose givré et Citron givré.',
  },
  {
    id: 'petrole',
    name: 'Pétrole',
    hex: '#075B63',
    rgb: '7, 91, 99',
    role: 'annexe',
    mood: 'Force tranquille',
    usage: 'Kits de bienvenue, compositions éditoriales calmes et associations avec Rose ou Citron givré.',
  },
  {
    id: 'rose-givre',
    name: 'Rose givré',
    hex: '#EBC7DE',
    rgb: '235, 199, 222',
    role: 'annexe',
    mood: 'Douceur rétro',
    usage: 'Fonds lumineux éditoriaux, fruit Olive lumineux sur Cerise noire et touches délicates.',
  },
  {
    id: 'citron-givre',
    name: 'Citron givré',
    hex: '#F2E66D',
    rgb: '242, 230, 109',
    role: 'annexe',
    mood: 'Optimisme & élan',
    usage: 'Blocs « Grande Idée » et « Promesse », signature sur fond sombre et accents solaires.',
  },
  {
    id: 'noir',
    name: 'Noir',
    hex: '#111111',
    rgb: '17, 17, 17',
    role: 'reserve',
    mood: 'Réserve monochrome',
    usage: 'Papeterie monochrome, impression une couleur et fond de secours à contraste maximal.',
  },
  {
    id: 'blanc',
    name: 'Blanc',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    role: 'reserve',
    mood: 'Respiration pure',
    usage: 'Fonds éditoriaux propres, déclinaisons en aplat et réserve de lisibilité.',
  },
];

export const COLOR_BY_ID: Record<string, BrandColor> = Object.fromEntries(
  BRAND_COLORS.map((c) => [c.id, c])
);

export interface LogoPreset {
  id: string;
  label: string;
  inkId: string;
  oliveId: string;
  bgId: string;
  withBaseline: boolean;
  category: 'reference' | 'contraste' | 'aplat';
}

export const REFERENCE_LOCKUPS: LogoPreset[] = [
  {
    id: 'ref-cerise-rose',
    label: 'Cerise noire + Framboise / Rose givré · avec baseline',
    inkId: 'cerise-noire',
    oliveId: 'framboise',
    bgId: 'rose-givre',
    withBaseline: true,
    category: 'reference',
  },
  {
    id: 'ref-citron-cerise',
    label: 'Citron givré + Rose givré / Cerise noire · avec baseline',
    inkId: 'citron-givre',
    oliveId: 'rose-givre',
    bgId: 'cerise-noire',
    withBaseline: true,
    category: 'reference',
  },
  {
    id: 'ref-noir-blanc',
    label: 'Noir / Blanc · sans baseline',
    inkId: 'noir',
    oliveId: 'noir',
    bgId: 'blanc',
    withBaseline: false,
    category: 'reference',
  },
  {
    id: 'ref-blanc-noir',
    label: 'Blanc / Noir · sans baseline',
    inkId: 'blanc',
    oliveId: 'blanc',
    bgId: 'noir',
    withBaseline: false,
    category: 'reference',
  },
];

export const SOLID_INK_LOCKUPS: LogoPreset[] = [
  {
    id: 'ink-cerise',
    label: 'Cerise noire / Blanc · sans baseline',
    inkId: 'cerise-noire',
    oliveId: 'cerise-noire',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-saphir',
    label: 'Bleu saphir / Blanc · sans baseline',
    inkId: 'bleu-saphir',
    oliveId: 'bleu-saphir',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-emeraude',
    label: 'Émeraude / Blanc · sans baseline',
    inkId: 'emeraude',
    oliveId: 'emeraude',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-framboise',
    label: 'Framboise / Blanc · sans baseline',
    inkId: 'framboise',
    oliveId: 'framboise',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-prune',
    label: 'Prune royale / Blanc · sans baseline',
    inkId: 'prune-royale',
    oliveId: 'prune-royale',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-petrole',
    label: 'Pétrole / Blanc · sans baseline',
    inkId: 'petrole',
    oliveId: 'petrole',
    bgId: 'blanc',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-rose-prune',
    label: 'Rose givré / Prune royale · sans baseline',
    inkId: 'rose-givre',
    oliveId: 'rose-givre',
    bgId: 'prune-royale',
    withBaseline: false,
    category: 'aplat',
  },
  {
    id: 'ink-citron-prune',
    label: 'Citron givré / Prune royale · sans baseline',
    inkId: 'citron-givre',
    oliveId: 'citron-givre',
    bgId: 'prune-royale',
    withBaseline: false,
    category: 'aplat',
  },
];

export const CONTRASTED_FRUIT_LOCKUPS: LogoPreset[] = [
  {
    id: 'cf-cerise-prune-citron',
    label: 'Cerise noire + Prune royale / Citron givré',
    inkId: 'cerise-noire',
    oliveId: 'prune-royale',
    bgId: 'citron-givre',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-saphir-cerise-citron',
    label: 'Bleu saphir + Cerise noire / Citron givré',
    inkId: 'bleu-saphir',
    oliveId: 'cerise-noire',
    bgId: 'citron-givre',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-emeraude-cerise-blanc',
    label: 'Émeraude + Cerise noire / Blanc',
    inkId: 'emeraude',
    oliveId: 'cerise-noire',
    bgId: 'blanc',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-framboise-cerise-blanc',
    label: 'Framboise + Cerise noire / Blanc',
    inkId: 'framboise',
    oliveId: 'cerise-noire',
    bgId: 'blanc',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-prune-cerise-citron',
    label: 'Prune royale + Cerise noire / Citron givré',
    inkId: 'prune-royale',
    oliveId: 'cerise-noire',
    bgId: 'citron-givre',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-petrole-cerise-citron',
    label: 'Pétrole + Cerise noire / Citron givré',
    inkId: 'petrole',
    oliveId: 'cerise-noire',
    bgId: 'citron-givre',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-rose-citron-cerise',
    label: 'Rose givré + Citron givré / Cerise noire',
    inkId: 'rose-givre',
    oliveId: 'citron-givre',
    bgId: 'cerise-noire',
    withBaseline: true,
    category: 'contraste',
  },
  {
    id: 'cf-citron-rose-cerise',
    label: 'Citron givré + Rose givré / Cerise noire',
    inkId: 'citron-givre',
    oliveId: 'rose-givre',
    bgId: 'cerise-noire',
    withBaseline: true,
    category: 'contraste',
  },
];

export interface BusinessField {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyLever: string;
  connectedIds: string[];
  weaveExplanation: string;
}

export const BUSINESS_FIELDS: BusinessField[] = [
  {
    id: 'strategie',
    number: '01',
    title: 'Stratégie & développement',
    summary: 'Vision, ambition, positionnement, modèle économique et évolution de l’activité.',
    keyLever: 'Fixer un cap lisible qui arbitre chaque décision opérationnelle.',
    connectedIds: ['marketing', 'finance', 'commerce'],
    weaveExplanation:
      'Clarifier le positionnement et le modèle économique oriente directement le discours de marque, les objectifs commerciaux et les priorités budgétaires.',
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Marketing & communication',
    summary: 'Différenciation, marque, expérience client, acquisition et fidélisation.',
    keyLever: 'Rendre visible ce qui fait déjà la singularité réelle de l’entreprise.',
    connectedIds: ['strategie', 'commerce', 'rh'],
    weaveExplanation:
      'Une marque affirmée nourrit l’acquisition commerciale, aligne le parcours client et renforce l’attractivité auprès des équipes.',
  },
  {
    id: 'organisation',
    number: '03',
    title: 'Organisation & structuration',
    summary: 'Processus, priorités, organisation du travail et conduite du changement.',
    keyLever: 'Créer un cadre souple qui libère le temps dirigeant sans alourdir.',
    connectedIds: ['rh', 'finance', 'commerce'],
    weaveExplanation:
      'Structurer les priorités et les processus fluidifie le quotidien des équipes, sécurise la qualité client et protège la rentabilité.',
  },
  {
    id: 'rh',
    number: '04',
    title: 'Ressources humaines & management',
    summary: 'Équipes, recrutement, fidélisation, culture et dynamique collective.',
    keyLever: 'Faire grandir la culture interne au rythme de l’ambition.',
    connectedIds: ['organisation', 'strategie', 'marketing'],
    weaveExplanation:
      'Des rôles clairs et une culture incarnée soutiennent la conduite du changement et portent la promesse de marque au quotidien.',
  },
  {
    id: 'finance',
    number: '05',
    title: 'Finance & pilotage',
    summary: 'Indicateurs, budget, rentabilité, performance et aide à la décision.',
    keyLever: 'Piloter avec des repères simples pour oser investir au bon moment.',
    connectedIds: ['strategie', 'organisation', 'commerce'],
    weaveExplanation:
      'Des indicateurs lisibles relient les décisions commerciales aux capacités d’organisation et sécurisent les ambitions de développement.',
  },
  {
    id: 'commerce',
    number: '06',
    title: 'Commerce & relation client',
    summary: 'Stratégie commerciale, développement du chiffre d’affaires et parcours client.',
    keyLever: 'Transformer la valeur perçue en croissance durable et fidèle.',
    connectedIds: ['organisation', 'rh', 'finance', 'marketing'],
    weaveExplanation:
      'Une décision commerciale touche l’organisation, les équipes, les moyens financiers et l’expérience client : c’est cette lecture d’ensemble qui crée la valeur.',
  },
];

export interface PersonalityTrait {
  title: string;
  description: string;
}

export const PERSONALITY_TRAITS: PersonalityTrait[] = [
  {
    title: 'Ambitieuse',
    description: 'Encourager à voir plus grand, sans sous-estimer ses forces.',
  },
  {
    title: 'Stratégique',
    description: 'Prendre de la hauteur et relier les sujets entre eux.',
  },
  {
    title: 'Humaine',
    description: 'Placer les personnes au cœur du développement.',
  },
  {
    title: 'Positive & stimulante',
    description: 'Donner de l’élan et reconnaître les progrès.',
  },
  {
    title: 'Exigeante',
    description: 'Croire en la progression et en la qualité du travail.',
  },
  {
    title: 'Authentique',
    description: 'Partir de l’identité réelle, pas d’un modèle à imposer.',
  },
];

export interface CTBStep {
  id: 'clarifier' | 'tisser' | 'booster';
  letter: 'C' | 'T' | 'B';
  kicker: string;
  verb: string;
  headline: string;
  description: string;
  cap: string;
  summaryLine: string;
  accentColor: string;
  questions: string[];
  deliverables: string[];
}

export const CTB_STEPS: CTBStep[] = [
  {
    id: 'clarifier',
    letter: 'C',
    kicker: 'Clarifier · Comprendre',
    verb: 'Clarifier',
    headline: 'Faire le point pour y voir clair.',
    description:
      'Poser les choses, comprendre la situation et identifier les forces, les fragilités, les enjeux, les besoins et les ambitions. Sortir du brouillard, prendre de la hauteur et retrouver une vision claire de ce que l’on veut construire.',
    cap: 'Savoir d’où l’on part et où l’on souhaite aller.',
    summaryLine: 'Clarifier pour savoir où aller.',
    accentColor: '#00745F',
    questions: [
      'Quelles sont les forces déjà présentes dans l’entreprise et chez son dirigeant ?',
      'Quels sujets consomment de l’énergie sans créer de levier durable ?',
      'À quoi ressemble la prochaine saison souhaitée à 12 et 24 mois ?',
    ],
    deliverables: [
      'Diagnostic transversal 360° (Business & Posture)',
      'Cartographie des forces, fragilités et enjeux clés',
      'Formulation claire du cap et des priorités',
    ],
  },
  {
    id: 'tisser',
    letter: 'T',
    kicker: 'Tisser · Relier',
    verb: 'Tisser',
    headline: 'Construire une vision d’ensemble.',
    description:
      'Mettre en relation les dimensions de l’entreprise, faire émerger les liens et identifier les leviers. Donner du sens aux décisions et bâtir une toile cohérente, complète et stratégique, qui tient compte de la réalité de l’entreprise.',
    cap: 'Relier les sujets plutôt que multiplier les actions isolées.',
    summaryLine: 'Tisser pour construire intelligemment.',
    accentColor: '#720D35',
    questions: [
      'Comment une décision commerciale ou marketing impacte-t-elle l’organisation et les équipes ?',
      'Quels chantiers se renforcent mutuellement au lieu de se disperser ?',
      'Comment aligner l’identité du dirigeant avec le positionnement de l’entreprise ?',
    ],
    deliverables: [
      'Toile stratégique reliant les 6 champs de l’entreprise',
      'Arbitrages cohérents avec les ressources réelles',
      'Feuille de route coordonnée sans traitement en silos',
    ],
  },
  {
    id: 'booster',
    letter: 'B',
    kicker: 'Booster · Mettre en mouvement',
    verb: 'Booster',
    headline: 'Donner l’élan pour oser et avancer.',
    description:
      'Définir les actions et les priorités, impulser leur mise en place et entretenir une dynamique de progression. C’est aussi renforcer la confiance, l’audace, l’énergie et l’ambition du dirigeant, pour qu’il prenne pleinement sa place.',
    cap: 'Transformer la stratégie en mouvement, avec la personne.',
    summaryLine: 'Booster pour oser et avancer.',
    accentColor: '#D42F70',
    questions: [
      'Quelles premières actions concrètes créent un élan immédiat et mesurable ?',
      'Comment valoriser les réussites déjà acquises pour ancrer la légitimité ?',
      'Quel rythme de pilotage permet de tenir le cap avec les équipes ?',
    ],
    deliverables: [
      'Plan d’action priorisé et cadence de suivi stratégique',
      'Accompagnement à la coordination avec les équipes',
      'Valorisation du dirigeant (personal branding & posture assumée)',
    ],
  },
];

export const EMAIL_SIGNATURE_TEXT = `Charline Teissier Blanche
Conseil stratégique & accompagnement
BLOOM · your business, yourself`;
