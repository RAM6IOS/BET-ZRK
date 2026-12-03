import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { PORTFOLIO_ITEMS, STITCH_IMAGES } from '../data/betZrkData';
import { AppRoute, PortfolioItem } from '../types';

interface CharpenteMetalliquePageProps {
  onNavigate: (route: AppRoute, sectionId?: string, prefill?: string) => void;
  onInspectProject: (item: PortfolioItem) => void;
}

export function CharpenteMetalliquePage({
  onNavigate,
  onInspectProject,
}: CharpenteMetalliquePageProps) {
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [spanMeters, setSpanMeters] = useState(24);
  const [lengthMeters, setLengthMeters] = useState(50);
  const [heightMeters, setHeightMeters] = useState(8);
  const [buildingType, setBuildingType] = useState<'logistique' | 'pont_roulant' | 'auvent'>(
    'logistique',
  );

  const surfaceArea = spanMeters * lengthMeters;
  const baseKgPerSqm =
    buildingType === 'pont_roulant' ? 46 : buildingType === 'logistique' ? 32 : 22;
  const spanFactor = spanMeters > 30 ? 1.18 : spanMeters > 20 ? 1.05 : 1;
  const estimatedSteelTons = ((surfaceArea * baseKgPerSqm * spanFactor) / 1000).toFixed(1);
  const recommendedProfile =
    spanMeters >= 35
      ? 'Fermes treillis Warren (S355)'
      : buildingType === 'pont_roulant'
        ? 'Portiques HEA / HEB + Chemin de roulement'
        : 'Portiques IPE 400–550 à inertie variable';

  const handleTransferToQuote = () => {
    const summary = `Pré-dimensionnement souhaité : ${
      buildingType === 'pont_roulant'
        ? 'Usine avec pont roulant'
        : buildingType === 'logistique'
          ? 'Hangar de stockage / logistique'
          : 'Auvent / extension métallique'
    } — Dimensions : ${lengthMeters}m x ${spanMeters}m (${surfaceArea} m²), Hauteur sous sablière ${heightMeters}m. Tonnage indicatif estimé : ~${estimatedSteelTons} T (${recommendedProfile}).`;
    onNavigate('accueil', 'devis', summary);
  };

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HEADER BANNER & MASTER BRIEF */}
      <section className="w-full bg-surface py-space-xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full flex flex-col gap-space-lg">
          {/* Cadastral Datum & Breadcrumb Bar */}
          <div className="w-full flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low px-space-md py-space-xs">
            <div className="flex items-center gap-space-xs font-mono-sm text-mono-sm text-on-surface-variant">
              <button
                type="button"
                onClick={() => onNavigate('accueil')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                ACCUEIL
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={() => onNavigate('accueil', 'expertises')}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                NOS EXPERTISES
              </button>
              <span>/</span>
              <span className="text-primary font-semibold">[LOT 04 — CHARPENTE MÉTALLIQUE]</span>
            </div>
            <div className="flex items-center gap-space-md font-mono-sm text-mono-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-space-xs">
                <span className="w-1.5 h-1.5 bg-secondary" />
                SYS-REF: ALG-DZ-STR-2025
              </span>
              <span className="hidden sm:inline">DTR-BC 2.44 / EUROCODE 3</span>
            </div>
          </div>

          {/* Main Headline Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-end pt-space-sm">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-space-xs bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider w-fit">
                <span className="w-2 h-2 bg-secondary" />
                PÔLE CONSTRUCTION &amp; INGÉNIERIE MÉTALLIQUE
              </div>
              <h1
                className="font-display-hero text-display-hero text-primary tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Conception, Calcul et Réalisation de Structures &amp; Hangars Métalliques
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-4xl">
                Une maîtrise intégrale de la chaîne de valeur : du dimensionnement réglementaire
                aux plans de calepinage, de l&apos;usinage en préfabrication jusqu&apos;au levage
                de haute précision sur site civil et saharien.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-space-md bg-surface-container p-space-md">
              <div className="flex items-center justify-between font-mono-sm text-mono-sm text-on-surface-variant py-1 bg-surface-container-high px-space-xs">
                <span>INDEX SPÉCIFICATIONS</span>
                <span>BLIDA (09) &amp; NATIONAL</span>
              </div>
              <div className="grid grid-cols-2 gap-space-sm tabular-nums">
                <div className="p-space-xs bg-surface flex flex-col">
                  <span className="font-mono-sm text-mono-sm text-on-surface-variant">
                    PORTÉE MAX LIBRE
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">48.00 m</span>
                </div>
                <div className="p-space-xs bg-surface flex flex-col">
                  <span className="font-mono-sm text-mono-sm text-on-surface-variant">
                    QUALITÉ ACIER
                  </span>
                  <span className="font-headline-sm text-headline-sm text-secondary">
                    S275 / S355
                  </span>
                </div>
                <div className="p-space-xs bg-surface flex flex-col">
                  <span className="font-mono-sm text-mono-sm text-on-surface-variant">
                    NORMATIF SISMIQUE
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    RPA99 / V2003
                  </span>
                </div>
                <div className="p-space-xs bg-surface flex flex-col">
                  <span className="font-mono-sm text-mono-sm text-on-surface-variant">
                    TONNAGE TRAITÉ
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">+12 400 T</span>
                </div>
              </div>
              <div className="flex items-center gap-space-xs font-mono-sm text-mono-sm text-on-surface-variant pt-space-xs">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  verified
                </span>
                <span>Certification assemblages boulons HR 8.8 / 10.9</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CYCLE DE VIE COMPLET (TECHNICAL PROCESS) */}
      <section className="w-full bg-surface-container-low py-space-2xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-mono-sm text-mono-sm text-secondary uppercase tracking-widest font-semibold">
                + PROTOCOLE D&apos;EXÉCUTION TECHNIQUE
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                Cycle de Vie Complet d&apos;un Projet Métallique
              </h2>
            </div>
            <p className="font-mono-sm text-mono-sm text-on-surface-variant max-w-md">
              Chaque jalon est borné par des fiches d&apos;approbation et notes de calculs
              contradictoires conformes aux règles parasismiques algériennes (RPA).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-desktop">
            {[
              {
                phase: 'PHASE 01',
                code: 'ING-01',
                title: 'Étude & Conception préliminaire',
                desc: "Analyse topographique, choix cinématique des géométries, trames de portées libres, définition des descentes de charges et cartographie d'exposition aux surcharges climatiques RNV 2013 (vent et neige).",
                deliverable: "LIVRABLE : Plan d'implantation & Modèle 3D filaire",
              },
              {
                phase: 'PHASE 02',
                code: 'ING-02',
                title: 'Calculs de Structure & Eurocodes',
                desc: "Modélisation éléments finis (MEF). Dimensionnement des profilés IPE, HEA, HEB et PRS. Justification analytique des assemblages, platines d'about, jarrets et vérification au cisaillement des boulons HR.",
                deliverable: 'LIVRABLE : Note de calcul certifiée CTC / Bureau de contrôle',
              },
              {
                phase: 'PHASE 03',
                code: 'EXE-03',
                title: "Plans d'Exécution & Atelier",
                desc: "Élaboration sous Tekla Structures des fiches de débit, de perçage et de grugeage. Établissement des plans de traçage, calepinage précis des tôles de couverture, panneaux d'ossature et contreventements.",
                deliverable: "LIVRABLE : Fichiers DSTV CNC & Plans d'atelier côtés",
              },
              {
                phase: 'PHASE 04',
                code: 'PRÉ-04',
                title: 'Préfabrication en Usine',
                desc: 'Usinage à haute cadence des membrures, soudure semi-automatique certifiée sous flux continu. Traitement anticorrosion de surface : grenaillage au degré Sa 2.5, application du primaire époxy et laque polyuréthane.',
                deliverable: "LIVRABLE : PV d'essais non-destructifs (CND) & Épaisseurs",
              },
              {
                phase: 'PHASE 05',
                code: 'SITE-05',
                title: 'Levage & Montage sur Site',
                desc: "Acheminement sur chantiers avec convois adaptés. Opérations de grutage lourd, réglage des aplombs au théodolite numérique, serrage au couple dynamométrique contrôlé des tiges d'ancrage et boulons haute résistance.",
                deliverable: 'LIVRABLE : PV de récolement géométrique & Torquage',
              },
              {
                phase: 'PHASE 06',
                code: 'FIN-06',
                title: 'Bardage, Couverture & Finitions',
                desc: "Pose de panneaux sandwich PIR/PUR haute densité ou simple peau nervurée. Intégration de voûtes d'éclairage zénithal polycarbonate, chéneaux d'évacuation gravitaire, portes sectionnelles et exutoires de désenfumage.",
                deliverable: 'LIVRABLE : Réception définitive & Dossier des Ouvrages Exécutés',
              },
            ].map((item) => (
              <div
                key={item.phase}
                className="bg-surface p-space-lg flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-center justify-between py-1.5 bg-surface-container-high px-space-sm">
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold">
                      {item.phase}
                    </span>
                    <span className="font-mono-sm text-mono-sm text-on-surface-variant">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary">{item.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">{item.desc}</p>
                </div>
                <div className="pt-space-md mt-space-md bg-surface-container-lowest p-space-xs font-mono-sm text-mono-sm text-on-surface">
                  {item.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: GALERIE TECHNIQUE DÉTAILLÉE */}
      <section className="w-full bg-primary text-on-primary py-space-2xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-mono-sm text-mono-sm text-secondary-container uppercase tracking-widest font-semibold">
                + ARCHIVE PHOTOGRAPHIQUE DE CHANTIER
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-primary tracking-tight">
                Ouvrages Témoins en Phase Montage &amp; Exploitation
              </h2>
            </div>
            <div className="flex items-center gap-space-sm font-mono-sm text-mono-sm text-inverse-primary bg-primary-container px-space-sm py-space-xs w-fit">
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
              <span>DOCUMENTATION IN SITU — ZONES INDUSTRIELLES DZ</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-desktop items-stretch">
            {/* Witness Card 1 */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onInspectProject(PORTFOLIO_ITEMS[0])}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectProject(PORTFOLIO_ITEMS[0]);
                }
              }}
              className="flex flex-col bg-primary-container shadow-xl cursor-pointer group text-left"
            >
              <div className="w-full aspect-[16/10] overflow-hidden bg-tertiary-container relative">
                <ResilientImage
                  src={STITCH_IMAGES.steelFrameworkErection}
                  alt="Montage d'une immense ossature métallique industrielle avec fermes triangulées et grues de levage"
                  fallbackTitle="Charpente Lourde à Portée Libre"
                  fallbackCode="STR-DZ-TREILLIS-42"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary/90 text-on-primary font-mono-sm text-mono-sm px-space-sm py-space-xs backdrop-blur-sm">
                  PHASE : ÉRECTION DES FERMES TREILLIS
                </div>
                <div className="absolute bottom-4 right-4 bg-secondary text-on-secondary font-mono-sm text-mono-sm px-space-sm py-space-xs font-semibold tabular-nums">
                  ALTITUDE TRAVAIL : +18.50 M
                </div>
              </div>
              <div className="p-space-lg flex flex-col gap-space-md flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between font-mono-sm text-mono-sm text-inverse-primary">
                    <span>RÉF : STR-DZ-TREILLIS-42</span>
                    <span>STRUCTURE OUVERTE HYPERSTATIQUE</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-primary">
                    Charpente Lourde à Portée Libre Sans Poteau Central
                  </h3>
                  <p className="font-body-md text-body-md text-inverse-primary">
                    Assemblage d&apos;une nef logistique de grande envergure. Utilisation de poutres
                    treillis Warren à haute résistance pour éliminer les retombées intérieures et
                    maximiser le volume de manutention pour grues automotrices.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-space-xs pt-space-xs text-center font-mono-sm text-mono-sm tabular-nums">
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">
                      PORTÉE TRUMEAU
                    </span>
                    <span className="font-bold text-on-primary">42 Mètres</span>
                  </div>
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">COEF RPA (R)</span>
                    <span className="font-bold text-secondary-container">R = 4.0</span>
                  </div>
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">LIAISONS</span>
                    <span className="font-bold text-on-primary">Boulonnage HR</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Witness Card 2 */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onInspectProject(PORTFOLIO_ITEMS[1])}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectProject(PORTFOLIO_ITEMS[1]);
                }
              }}
              className="flex flex-col bg-primary-container shadow-xl cursor-pointer group text-left"
            >
              <div className="w-full aspect-[16/10] overflow-hidden bg-tertiary-container relative">
                <ResilientImage
                  src={STITCH_IMAGES.completedIndustrialHangar}
                  alt="Hangar industriel moderne entièrement bardé avec quais et voiries achevées"
                  fallbackTitle="Hangar Industriel Clé en Main"
                  fallbackCode="STR-DZ-CLADDING-LOG"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary/90 text-on-primary font-mono-sm text-mono-sm px-space-sm py-space-xs backdrop-blur-sm">
                  PHASE : CLOS-COUVERT LIVRÉ &amp; EXPLOITÉ
                </div>
                <div className="absolute bottom-4 right-4 bg-primary text-on-primary font-mono-sm text-mono-sm px-space-sm py-space-xs tabular-nums">
                  SURFACE COUVERTE : 8 500 M²
                </div>
              </div>
              <div className="p-space-lg flex flex-col gap-space-md flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between font-mono-sm text-mono-sm text-inverse-primary">
                    <span>RÉF : STR-DZ-CLADDING-LOG</span>
                    <span>COMPLEXE INDUSTRIEL ET ATELIERS</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-primary">
                    Hangar Industriel Clé en Main &amp; Quais Logistiques
                  </h3>
                  <p className="font-body-md text-body-md text-inverse-primary">
                    Bâtiment industriel complet équipé de bardage double peau avec isolation
                    thermique renforcée face aux amplitudes climatiques extrêmes. Intégration de
                    portes sectionnelles industrielles, auvents et voiries lourdes.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-space-xs pt-space-xs text-center font-mono-sm text-mono-sm tabular-nums">
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">BARDAGE</span>
                    <span className="font-bold text-on-primary">Sandwich 80mm</span>
                  </div>
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">
                      HAUTEUR SOUS FERME
                    </span>
                    <span className="font-bold text-secondary-container">11.20 M</span>
                  </div>
                  <div className="bg-tertiary p-space-xs">
                    <span className="text-on-tertiary-container block text-[10px]">LIVRAISON</span>
                    <span className="font-bold text-on-primary">Clé en Main</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TYPOLOGIES D'OUVRAGES RÉALISABLES */}
      <section className="w-full bg-surface py-space-2xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono-sm text-mono-sm text-secondary uppercase tracking-widest font-semibold">
              + PROGRAMMES CONSTRUCTIFS
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Typologies d&apos;Ouvrages Métalliques Réalisables
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
              Du simple auvent agricole aux usines de fabrication lourdes équipées d&apos;engins de
              levage continus, nous adaptons les trames porteuses aux process industriels
              spécifiques de chaque exploitant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
            {[
              {
                icon: 'warehouse',
                iconBg: 'bg-primary text-on-primary',
                title: 'Hangars de Stockage & Logistique',
                desc: "Grandes portées sans appuis intermédiaires pour un gerbage maximal en hauteur. Aménagement de zones de déchargement, sas d'étanchéité et plateformes de distribution.",
                apps: 'Applications : Agroalimentaire, distribution, froid négatif.',
              },
              {
                icon: 'precision_manufacturing',
                iconBg: 'bg-secondary text-on-secondary',
                title: 'Usines avec Ponts Roulants',
                desc: 'Dimensionnement des chemins de roulement selon les cycles de fatigue dynamique. Portiques avec consoles renforcées et poteaux mixtes profilés pour charges de 5T à 32T.',
                apps: 'Applications : Chaudronnerie, extrusion plastique, sidérurgie.',
              },
              {
                icon: 'roofing',
                iconBg: 'bg-primary text-on-primary',
                title: 'Auvents, Cours & Extensions',
                desc: "Couverture de zones de manœuvre, extensions en porte-à-faux d'installations existantes sans interruption de la chaîne logistique en activité.",
                apps: 'Applications : Postes de pesage, quais camion, abris matériel.',
              },
              {
                icon: 'domain',
                iconBg: 'bg-surface-container-highest text-primary',
                title: 'Bâtiments Mixtes & Planchers Collaborants',
                desc: 'Ossatures multi-niveaux associant acier de charpente et planchers béton coulés sur bacs acier collaborants. Solution rapide pour sièges administratifs industriels.',
                apps: "Applications : Bureaux d'usine, showrooms techniques, R+2 à R+4.",
              },
            ].map((typo) => (
              <div
                key={typo.title}
                className="bg-surface-container-low p-space-lg flex flex-col justify-between shadow-sm"
              >
                <div className="flex flex-col gap-space-md">
                  <div className={`w-10 h-10 ${typo.iconBg} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[24px]">{typo.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary">{typo.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{typo.desc}</p>
                </div>
                <div className="pt-space-md font-mono-sm text-mono-sm text-secondary font-semibold">
                  {typo.apps}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMPARATEUR TECHNIQUE & AVANTAGES DE L'ACIER */}
      <section className="w-full bg-surface-container py-space-2xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-mono-sm text-mono-sm text-secondary uppercase tracking-widest font-semibold">
                + ANALYSE TECHNICO-ÉCONOMIQUE
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                Pourquoi Choisir la Charpente Métallique ?
              </h2>
            </div>
            <p className="font-mono-sm text-mono-sm text-on-surface-variant max-w-sm">
              Comparaison objective des performances constructives par rapport aux filières
              traditionnelles en béton armé coulé en place.
            </p>
          </div>

          <div className="w-full overflow-x-auto shadow-sm bg-surface">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-on-primary font-mono-sm text-mono-sm uppercase">
                  <th className="p-space-md">PARAMÈTRE DE COMPARAISON</th>
                  <th className="p-space-md bg-secondary text-on-secondary">
                    SOLUTION MÉTALLIQUE BET ZRK
                  </th>
                  <th className="p-space-md">BÉTON ARMÉ CLASSIQUE</th>
                  <th className="p-space-md text-right">GAIN OBSERVÉ</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface tabular-nums">
                {[
                  {
                    param: "Délai global d'exécution",
                    steel: 'Fabrication préfabriquée en atelier + montage à sec sur site',
                    concrete: 'Temps de coffrage, ferraillage, coulage et cure de 28 jours',
                    gain: '-40% À -60% DE DÉLAI',
                    striped: true,
                  },
                  {
                    param: 'Portées libres sans poteaux',
                    steel: "Jusqu'à 48m en profilés standards et treillis sans retombée massive",
                    concrete:
                      'Limité à 12-16m sauf poutres précontraintes coûteuses et lourdes',
                    gain: '+200% DE VOLUME UTILE',
                    striped: false,
                  },
                  {
                    param: 'Comportement Parasismique (RPA)',
                    steel: "Ductilité élevée, absorption d'énergie optimale, poids propre allégé",
                    concrete:
                      'Masse sismique élevée sollicitant sévèrement les fondations superficielles',
                    gain: 'RÉDUCTION EFFORT FONDATIONS',
                    striped: true,
                  },
                  {
                    param: 'Évolution & Modularité future',
                    steel: 'Démontabilité intégrale, perçages faciles pour trémies, extensions aisées',
                    concrete:
                      'Démolitions destructives complexes (sciage au diamant, renforts carbone)',
                    gain: '100% MODULABLE',
                    striped: false,
                  },
                  {
                    param: 'Empreinte carbone & Recyclage',
                    steel:
                      "Matériau 100% recyclable à l'infini sans perte de caractéristiques physiques",
                    concrete:
                      'Gravats volumineux difficilement valorisables sans concassage énergivore',
                    gain: 'ÉCONOMIE CIRCULAIRE',
                    striped: true,
                  },
                ].map((row) => (
                  <tr
                    key={row.param}
                    className={row.striped ? 'bg-surface-container-lowest' : 'bg-surface'}
                  >
                    <td className="p-space-md font-semibold text-primary">{row.param}</td>
                    <td className="p-space-md bg-surface-container-low font-medium">{row.steel}</td>
                    <td className="p-space-md text-on-surface-variant">{row.concrete}</td>
                    <td className="p-space-md font-mono-sm text-mono-sm text-right text-secondary font-bold">
                      {row.gain}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md pt-space-sm tabular-nums">
            <div className="p-space-md bg-surface flex flex-col gap-space-xs shadow-sm">
              <span className="font-mono-sm text-mono-sm text-secondary">RÉSISTANCE AU VENT</span>
              <span className="font-headline-sm text-headline-sm text-primary">160 km/h</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Calculé selon règles RNV Algérie zone côtière et hauts plateaux.
              </span>
            </div>
            <div className="p-space-md bg-surface flex flex-col gap-space-xs shadow-sm">
              <span className="font-mono-sm text-mono-sm text-secondary">TOLÉRANCE POSE</span>
              <span className="font-headline-sm text-headline-sm text-primary">± 2 mm</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Alignement par station totale laser sur têtes de poteaux.
              </span>
            </div>
            <div className="p-space-md bg-surface flex flex-col gap-space-xs shadow-sm">
              <span className="font-mono-sm text-mono-sm text-secondary">ISOLATION TOITURE</span>
              <span className="font-headline-sm text-headline-sm text-primary">U &lt; 0.28</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                W/(m²·K) par panneaux sandwich âme PIR ignifuge Euroclasse B-s2,d0.
              </span>
            </div>
            <div className="p-space-md bg-surface flex flex-col gap-space-xs shadow-sm">
              <span className="font-mono-sm text-mono-sm text-secondary">
                DURÉE DE VIE STRUCTURE
              </span>
              <span className="font-headline-sm text-headline-sm text-primary">50+ Ans</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Protection anticorrosion classe C3 / C4 selon ISO 12944.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CALL TO ACTION & INTERACTIVE PRE-DIMENSIONING ENGINE */}
      <section className="w-full bg-primary-container text-on-primary py-space-2xl px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center gap-space-lg">
          <div className="inline-flex items-center gap-space-xs px-space-sm py-space-xs bg-tertiary text-on-tertiary font-mono-sm text-mono-sm">
            <span className="material-symbols-outlined text-[16px] text-secondary-container">
              engineering
            </span>
            <span>DIVISION TRAVAUX MÉTALLIQUES &amp; ÉTUDES</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-primary tracking-tight max-w-3xl">
            Vous avez un projet de hangar, entrepôt ou structure métallique en Algérie ?
          </h2>
          <p className="font-body-lg text-body-lg text-inverse-primary max-w-2xl">
            Bénéficiez d&apos;un pré-dimensionnement gratuit de vos trames structurelles et
            d&apos;un chiffrage estimatif rigoureux sous 48 heures ouvrées par nos ingénieurs
            calculateurs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-sm">
            <button
              type="button"
              onClick={() => setEstimatorOpen((prev) => !prev)}
              className="px-space-xl py-space-md bg-secondary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider hover:bg-secondary-container hover:text-primary transition-colors flex items-center gap-space-xs shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">calculate</span>
              <span>
                {estimatorOpen
                  ? 'Masquer le simulateur de trame'
                  : 'Simulateur de pré-dimensionnement'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('accueil', 'devis')}
              className="px-space-lg py-space-md bg-tertiary text-on-primary font-mono-sm text-mono-sm uppercase tracking-wider hover:bg-primary transition-colors flex items-center gap-space-xs shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">request_quote</span>
              <span>Demander un devis direct</span>
            </button>
            <a
              className="px-space-lg py-space-md bg-surface text-primary font-mono-sm text-mono-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors flex items-center gap-space-xs shadow-md"
              href="https://wa.me/213552145584"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">chat</span>
              <span className="tabular-nums">WhatsApp Direct : +213 552 14 55 84</span>
            </a>
          </div>

          {estimatorOpen && (
            <div className="w-full mt-space-md bg-tertiary p-space-lg text-left shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-on-primary/15 mb-5">
                <div>
                  <span className="font-mono-sm text-mono-sm text-secondary-container uppercase block">
                    OUTIL D&apos;ESTIMATION INDICATIVE BET ZRK
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-primary">
                    Pré-dimensionnement Rapide de Structure Métallique
                  </h3>
                </div>
                <span className="font-mono-sm text-[11px] text-on-tertiary-container">
                  BASE EUROCODE 3 / RPA 99
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="sim-type"
                    className="font-mono-sm text-[11px] text-inverse-primary uppercase"
                  >
                    Typologie d&apos;ouvrage
                  </label>
                  <select
                    id="sim-type"
                    value={buildingType}
                    onChange={(e) =>
                      setBuildingType(
                        e.target.value as 'logistique' | 'pont_roulant' | 'auvent',
                      )
                    }
                    className="p-2.5 bg-primary-container text-on-primary font-mono-sm text-mono-sm focus:outline-none focus:ring-1 focus:ring-secondary-container"
                  >
                    <option value="logistique">Hangar Stockage / Logistique</option>
                    <option value="pont_roulant">Usine avec Pont Roulant</option>
                    <option value="auvent">Auvent / Extension Ouverte</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="sim-span"
                    className="font-mono-sm text-[11px] text-inverse-primary uppercase tabular-nums"
                  >
                    Portée libre (Largeur) : {spanMeters} m
                  </label>
                  <input
                    id="sim-span"
                    type="range"
                    min={10}
                    max={48}
                    step={2}
                    value={spanMeters}
                    onChange={(e) => setSpanMeters(Number(e.target.value))}
                    className="accent-secondary-container mt-2"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="sim-length"
                    className="font-mono-sm text-[11px] text-inverse-primary uppercase tabular-nums"
                  >
                    Longueur totale : {lengthMeters} m (Hauteur {heightMeters} m)
                  </label>
                  <div className="flex items-center gap-3 mt-1">
                    <input
                      id="sim-length"
                      type="range"
                      min={20}
                      max={150}
                      step={5}
                      value={lengthMeters}
                      onChange={(e) => setLengthMeters(Number(e.target.value))}
                      className="accent-secondary-container flex-1"
                    />
                    <input
                      aria-label="Hauteur sous sablière en mètres"
                      type="number"
                      min={4}
                      max={18}
                      value={heightMeters}
                      onChange={(e) =>
                        setHeightMeters(Math.max(4, Math.min(18, Number(e.target.value) || 6)))
                      }
                      className="w-16 p-1.5 bg-primary-container text-on-primary font-mono-sm text-mono-sm text-center tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-primary-container p-4 mb-5 tabular-nums">
                <div>
                  <span className="font-mono-sm text-[10px] text-on-primary-container uppercase block">
                    SURFACE COUVERTE
                  </span>
                  <span className="font-headline-md text-headline-sm text-on-primary">
                    {surfaceArea.toLocaleString('fr-FR')} m²
                  </span>
                </div>
                <div>
                  <span className="font-mono-sm text-[10px] text-on-primary-container uppercase block">
                    TONNAGE ACIER INDICATIF
                  </span>
                  <span className="font-headline-md text-headline-sm text-secondary-container">
                    ~ {estimatedSteelTons} Tonnes
                  </span>
                </div>
                <div>
                  <span className="font-mono-sm text-[10px] text-on-primary-container uppercase block">
                    OSSATURE RECOMMANDÉE
                  </span>
                  <span className="font-mono-sm text-mono-sm text-on-primary font-semibold">
                    {recommendedProfile}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-sm text-[11px] text-on-tertiary-container">
                  Estimation préliminaire hors sujétions sismiques particulières et ponts roulants
                  lourds.
                </span>
                <button
                  type="button"
                  onClick={handleTransferToQuote}
                  className="px-space-lg py-space-sm bg-secondary-container text-primary font-headline-sm text-mono-sm uppercase tracking-wider hover:bg-on-primary transition-colors cursor-pointer"
                >
                  Transférer vers demande de devis →
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-space-lg pt-space-md text-on-primary-container font-mono-sm text-mono-sm">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Notes de calcul conformes RPA &amp; Eurocode</span>
            </div>
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Déplacement sur toute l&apos;Algérie</span>
            </div>
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              <span>Assistance validation CTC garantie</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
