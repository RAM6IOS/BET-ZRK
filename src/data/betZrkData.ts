import { PortfolioItem, QuoteSubmission } from '../types';

export const STITCH_IMAGES = {
  steelFrameworkErection:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuASPlDegXFneR15-D-waHwD-k17m_ioWij-S0il19GJ-eDanPe4NQ6xbUP60DqOASZOfFKoSYKOP0Pu8oQAzL0B6Edc7H4RZNsi_AEQNsFs4Fj7iBbi1-9EqToH0UkvLTwIklrLGnke0X90CjRVCuCRKYhxdKCceA0vCFZqfmCkvyucdywGTYMC_5V_Ctx7iuHeuy6CfWYGuSONHvT8TjdnEDF1g8U95D-3rptVL6o',
  completedIndustrialHangar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDz5mvRuvr-QlWHHZoKjplAsi6cTAju5jwBwmthgtPDNxQBwQPDqz2oqPTShKfYu--Rk2Wolt-Rr5BWXEupMvvr8d2vMaArqbf3S-aSkN33gOT0USDrIkYqRH9hmnKFgZCa_nmIFAprC23qT86_AgGgFu8wmXIyevnD8JWHMLdoTwKr92zbqC9DMbdCl82K9Myx1k4P8ovpMeUl-fg7IgfuBe5EwaTGfnR2c5nOgZw',
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'cm-bli-019',
    refCode: 'DOSSIER REF: CM-BLI-019',
    statusLabel: "EN COURS D'ÉLÉVATION",
    statusHighlight: true,
    category: 'charpente',
    imageUrl: STITCH_IMAGES.steelFrameworkErection,
    imageAlt: 'Ossature métallique en treillis - Levage et boulonnage',
    hoverActionLabel: 'Examiner les assemblages',
    title: 'Ossature Métallique Lourde Haute Portée',
    description:
      'Assemblage boulonné HR 10.9, travées de grande dimension et stabilité sous sollicitations horizontales.',
    locationLabel: 'WILAYA 09 — ALGÉRIE',
    scopeLabel: 'ÉTUDE + SUIVI CHANTIER',
    norms: 'RPA 99 v2003 / Eurocode 3 / DTR-BC 2.44',
    specs: [
      { label: 'Portée libre', value: '42.00 m' },
      { label: 'Nuance acier', value: 'S355 JR' },
      { label: 'Boulonnerie', value: 'HR 10.9 précontrainte' },
      { label: 'Altitude montage', value: '+18.50 m' },
    ],
  },
  {
    id: 'hk-log-042',
    refCode: 'DOSSIER REF: HK-LOG-042',
    statusLabel: 'OUVRAGE RÉCEPTIONNÉ',
    statusHighlight: false,
    category: 'industriel',
    imageUrl: STITCH_IMAGES.completedIndustrialHangar,
    imageAlt: 'Hangar industriel achevé avec quais de déchargement et voirie',
    hoverActionLabel: 'Fiche technique bâtiment',
    title: 'Complexe de Stockage & Logistique',
    description:
      'Intégration des voiries poids lourds, dallage industriel renforcé, portails sectionnels et baies zénithales.',
    locationLabel: 'RÉALISATION CLÉ EN MAIN',
    scopeLabel: 'ÉTUDE + FABRICATION + POSE',
    norms: 'DTR BC 2.2 / NV65 RNV 2013 / ISO 12944 C3',
    specs: [
      { label: 'Surface couverte', value: '8 500 m²' },
      { label: 'Hauteur sous ferme', value: '11.20 m' },
      { label: 'Bardage', value: 'Panneaux PIR 80 mm' },
      { label: 'Dallage', value: 'Béton fibré 22 cm' },
    ],
  },
  {
    id: 'gc-blida-031',
    refCode: 'DOSSIER REF: GC-BLI-031',
    statusLabel: 'VISA CTC VALIDÉ',
    statusHighlight: false,
    category: 'geniecivil',
    imageUrl: STITCH_IMAGES.steelFrameworkErection,
    imageAlt: 'Infrastructure béton armé et massifs d’ancrage pour charpente industrielle',
    hoverActionLabel: 'Consulter la note de calcul',
    title: 'Infrastructures Béton Armé & Massifs Ancrés',
    description:
      'Dimensionnement parasismique des semelles isolées, longrines de redressement et dallages industriels à forte charge roulante.',
    locationLabel: 'Z.I. BENI MERED — BLIDA',
    scopeLabel: 'ÉTUDE GÉNIE CIVIL + VISA CTC',
    norms: 'RPA 99 v2003 (Zone III) / BAEL 91 / DTR BC 2.41',
    specs: [
      { label: 'Zone sismique', value: 'Zone III (Blida)' },
      { label: 'Béton structurel', value: 'C30/37 dosé 400 kg' },
      { label: 'Contrainte sol', value: '2.20 bars' },
      { label: 'Tiges d’ancrage', value: 'M30 Acier 8.8' },
    ],
  },
];

export const AVAILABLE_SERVICES = [
  { id: 'genie-civil', label: 'Génie Civil', value: 'Étude de génie civil' },
  { id: 'note-calcul', label: 'Note de Calcul', value: 'Note de calcul' },
  { id: 'hangar', label: 'Hangar Clé en Main', value: 'Construction de hangar' },
  { id: 'suivi', label: 'Suivi Chantier', value: 'Suivi de chantier' },
];

export const INITIAL_QUOTE_SUBMISSIONS: QuoteSubmission[] = [
  {
    id: 'q-1',
    refNumber: 'BET-ZRK-2025-078',
    fullName: 'Karim Benali',
    company: 'SARL Atlas Agro-Logistique',
    phone: '+213 551 84 22 10',
    email: 'k.benali@atlas-agro.dz',
    services: ['Construction de hangar', 'Étude de génie civil'],
    location: 'Blida — Zone Industrielle Beni Mered',
    projectDetails:
      'Entrepôt frigorifique et quai logistique 60m x 35m (2 100 m²), hauteur sous sablière 9.50m avec panneaux sandwich PIR 100mm.',
    attachedFiles: [{ name: 'plan_masse_lot14.pdf', sizeLabel: '4.2 Mo' }],
    submittedAt: '2025-05-14 10:18',
    status: 'En étude',
  },
  {
    id: 'q-2',
    refNumber: 'BET-ZRK-2025-079',
    fullName: 'Nabil Mansouri',
    company: 'EURL Métal Sud Industries',
    phone: '+213 661 45 90 33',
    email: 'direction@metalsud.dz',
    services: ['Note de calcul', 'Suivi de chantier'],
    location: 'Boumerdès — Ouled Moussa',
    projectDetails:
      'Unité de chaudronnerie lourde équipée d’un pont roulant bipoutre 16T. Besoin de note de calcul RPA / Eurocode 3 et plans d’exécution Tekla.',
    attachedFiles: [
      { name: 'levee_topo_ouled_moussa.dwg', sizeLabel: '6.8 Mo' },
      { name: 'rapport_sol_lnhc.pdf', sizeLabel: '2.9 Mo' },
    ],
    submittedAt: '2025-05-16 15:42',
    status: 'Devis transmis',
  },
  {
    id: 'q-3',
    refNumber: 'BET-ZRK-2025-080',
    fullName: 'Sofiane Khelifi',
    company: 'Groupe Bâtiment Centre',
    phone: '+213 770 12 38 64',
    email: 's.khelifi@gbc-dz.com',
    services: ['Étude de génie civil', 'Suivi de chantier'],
    location: 'Alger — Rouiba',
    projectDetails:
      'Bâtiment administratif mixte acier/béton R+3 sur planchers collaborants, surface totale 1 450 m².',
    attachedFiles: [],
    submittedAt: '2025-05-18 09:05',
    status: 'Nouveau',
  },
];
