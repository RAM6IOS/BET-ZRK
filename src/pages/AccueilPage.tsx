import { ChangeEvent, DragEvent, FormEvent, useRef, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import {
  AVAILABLE_SERVICES,
  PORTFOLIO_ITEMS,
  STITCH_IMAGES,
} from '../data/betZrkData';
import { AppRoute, PortfolioCategory, PortfolioItem, QuoteSubmission } from '../types';

interface AccueilPageProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onInspectProject: (item: PortfolioItem) => void;
  onSubmitQuote: (submission: Omit<QuoteSubmission, 'id' | 'refNumber' | 'submittedAt' | 'status'>) => string;
  prefilledNote?: string;
}

export function AccueilPage({
  onNavigate,
  onInspectProject,
  onSubmitQuote,
  prefilledNote = '',
}: AccueilPageProps) {
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioCategory>('all');

  // Quote Form State
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Construction de hangar']);
  const [location, setLocation] = useState('');
  const [projectDetails, setProjectDetails] = useState(prefilledNote);
  const [attachedFiles, setAttachedFiles] = useState<{ name: string; sizeLabel: string }[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredPortfolio =
    portfolioFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter);

  const toggleService = (value: string) => {
    setSelectedServices((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} Ko`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  };

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const next = Array.from(fileList).map((f) => ({
      name: f.name,
      sizeLabel: formatFileSize(f.size),
    }));
    setAttachedFiles((prev) => [...prev, ...next]);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    processFiles(e.dataTransfer.files);
  };

  const handleRemoveFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !phone.trim() || !email.trim() || !location.trim()) {
      setFormError('Veuillez renseigner tous les champs obligatoires marqués par (*).');
      return;
    }

    if (selectedServices.length === 0) {
      setFormError('Veuillez sélectionner au moins un type de prestation.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setFormError("Le format de l'adresse email est invalide.");
      return;
    }

    const ref = onSubmitQuote({
      fullName: fullName.trim(),
      company: company.trim(),
      phone: phone.trim(),
      email: email.trim(),
      services: selectedServices,
      location: location.trim(),
      projectDetails: projectDetails.trim(),
      attachedFiles,
    });

    setSubmittedRef(ref);
  };

  const handleResetForm = () => {
    setFullName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setSelectedServices(['Construction de hangar']);
    setLocation('');
    setProjectDetails('');
    setAttachedFiles([]);
    setFormError('');
    setSubmittedRef(null);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO VIEWPORT */}
      <section className="relative w-full bg-primary-container text-on-primary overflow-hidden">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl lg:py-space-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
            {/* Hero Textual Content */}
            <div className="lg:col-span-6 flex flex-col gap-space-md z-10">
              <div className="inline-flex items-center gap-space-xs bg-surface-container-high/20 px-space-sm py-space-xs w-fit">
                <span className="w-2 h-2 bg-secondary-container shrink-0" />
                <span className="font-mono-sm text-mono-sm text-primary-fixed tracking-wider uppercase">
                  BET ZRK · GÉNIE CIVIL &amp; CONSTRUCTION MÉTALLIQUE — BLIDA, ALGÉRIE
                </span>
              </div>
              <h1
                className="font-display-hero text-display-hero tracking-tight text-on-primary"
                style={{ textWrap: 'balance' }}
              >
                De l&apos;étude technique à la réalisation, vos projets prennent forme.
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary-container max-w-xl">
                BET ZRK vous accompagne dans vos projets de génie civil, d&apos;études techniques et
                de charpente métallique, de la conception calculée jusqu&apos;à la livraison sur
                site.
              </p>
              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <button
                  type="button"
                  onClick={() => scrollToSection('expertises')}
                  className="px-space-lg py-space-md bg-secondary-container text-primary font-headline-sm text-mono-lg uppercase tracking-wider hover:bg-on-primary transition-colors flex items-center gap-space-xs shadow-md whitespace-nowrap cursor-pointer"
                >
                  <span>Découvrir nos expertises</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('devis')}
                  className="px-space-lg py-space-md bg-transparent border border-primary-fixed/30 text-primary-fixed font-mono-sm text-mono-lg uppercase tracking-wider hover:bg-surface-container-high/20 transition-colors flex items-center gap-space-xs whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">request_quote</span>
                  <span>Demander un devis</span>
                </button>
              </div>
              {/* Technical baseline coordinates */}
              <div className="pt-space-md flex flex-wrap items-center gap-space-lg font-mono-sm text-mono-sm text-on-primary-container/90 tabular-nums">
                <div>
                  <span className="text-secondary-container">LAT:</span> 36°28&apos;12&quot; N
                </div>
                <div>
                  <span className="text-secondary-container">LON:</span> 02°49&apos;44&quot; E
                </div>
                <div>
                  <span className="text-secondary-container">REF-SYS:</span> RPA 99 / DTR-BC 2.2
                </div>
              </div>
            </div>

            {/* Architectural Hero Imagery Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative bg-tertiary-container shadow-xl overflow-hidden group">
                {/* Structural Datum Overlay */}
                <div className="absolute top-3 left-3 z-20 bg-primary/85 backdrop-blur px-space-sm py-1 text-on-primary font-mono-sm text-[10px] tracking-widest flex items-center gap-2 tabular-nums">
                  <span className="w-1.5 h-1.5 bg-secondary-container" />
                  <span>SEC-01 · COORD 36.47°N 2.83°E</span>
                </div>
                <div className="absolute top-3 right-3 z-20 bg-primary/85 backdrop-blur px-space-sm py-1 text-on-primary font-mono-sm text-[10px]">
                  ÉLÉVATION STRUCTURELLE
                </div>
                <div className="relative w-full h-[380px] lg:h-[480px] overflow-hidden">
                  <ResilientImage
                    src={STITCH_IMAGES.steelFrameworkErection}
                    alt="Montage d'ossature de charpente métallique BET ZRK"
                    fallbackTitle="Montage d'Ossature Métallique"
                    fallbackCode="SEC-01 · BLIDA"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-space-md bg-tertiary text-on-primary flex items-center justify-between gap-2 font-mono-sm text-mono-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary-container text-[18px]">
                      precision_manufacturing
                    </span>
                    <span>Ouvrage en treillis métallique haute portée</span>
                  </div>
                  <span className="text-on-tertiary-container font-semibold whitespace-nowrap">
                    [PHASE D&apos;ÉLÉVATION]
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION & PHILOSOPHIE TECHNIQUE */}
      <section className="w-full bg-surface py-space-xl lg:py-space-2xl" id="a-propos">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="bg-surface-container-low p-space-lg lg:p-space-xl shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="flex items-center gap-space-xs">
                  <span className="w-3 h-[2px] bg-secondary" />
                  <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                    Méthodologie &amp; Rigueur
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  La précision technique au service de vos projets.
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface leading-relaxed">
                  Nous proposons des prestations complètes en études de génie civil, calculs
                  techniques, plans d&apos;exécution, suivi de chantier et construction métallique.
                  Notre démarche conjugue rigueur géotechnique, modélisation parasismique et
                  maîtrise rigoureuse de l&apos;atelier de fabrication.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                  <div className="bg-surface-container p-space-md flex flex-col gap-1">
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold">
                      01. RÈGLEMENTS
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary">
                      DTR &amp; RPA
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Conformité parasismique algérienne certifiée.
                    </span>
                  </div>
                  <div className="bg-surface-container p-space-md flex flex-col gap-1">
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold">
                      02. TRAÇABILITÉ
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary">
                      Notes &amp; Plans
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Plans d&apos;armatures, coupes et calepinages exacts.
                    </span>
                  </div>
                  <div className="bg-surface-container p-space-md flex flex-col gap-1">
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold">
                      03. PILOTAGE
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary">
                      Terrain &amp; CTC
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Levée des réserves et visa technique sans délai.
                    </span>
                  </div>
                </div>
              </div>

              {/* Architectural Thumbnail Preview Asset */}
              <div className="lg:col-span-5 flex flex-col gap-space-xs">
                <div className="relative bg-surface-container shadow-md overflow-hidden">
                  <div className="w-full h-64 lg:h-80 overflow-hidden">
                    <ResilientImage
                      src={STITCH_IMAGES.completedIndustrialHangar}
                      alt="Bâtiment industriel fini par BET ZRK à Blida"
                      fallbackTitle="Complexe Industriel Livré"
                      fallbackCode="WILAYA DE BLIDA"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-space-sm bg-surface-container-high flex items-center justify-between font-mono-sm text-mono-sm">
                    <span className="text-on-surface">RÉALISATION INDUSTRIELLE FINIE</span>
                    <span className="text-secondary font-semibold">WILAYA DE BLIDA</span>
                  </div>
                </div>
                <span className="font-mono-sm text-[11px] text-on-surface-variant opacity-80 text-right">
                  Cadre d&apos;étude : Hangar logistique et plateformes de stockage.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NOS EXPERTISES (3 MAJOR CATEGORIES) */}
      <section className="w-full bg-surface py-space-xl lg:py-space-2xl" id="expertises">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col gap-space-xs mb-space-xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-[2px] bg-secondary" />
              <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                Pôles d&apos;intervention
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Nos Expertises &amp; Disciplines d&apos;Ingénierie
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Une chaîne de compétences intégrée pour garantir la pérennité structurelle et la
              conformité administrative de vos édifices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-stretch">
            {/* Category 01: Bureau d'Études Génie Civil */}
            <div className="lg:col-span-4 bg-surface-container p-space-lg flex flex-col justify-between shadow-sm">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono-sm text-mono-sm px-space-xs py-0.5 bg-surface-container-high text-primary font-semibold">
                    [PÔLE 01]
                  </span>
                  <span className="material-symbols-outlined text-secondary text-[24px]">
                    architecture
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-sm text-primary mb-1">
                    Bureau d&apos;Études Génie Civil
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Conception parasismique, études de sol et dimensionnement d&apos;infrastructures
                    lourdes.
                  </p>
                </div>
                <ul className="flex flex-col gap-space-xs font-mono-sm text-mono-sm text-on-surface">
                  {[
                    'Notes de calculs génie civil (RPA)',
                    "Plans d'exécution & de ferraillage",
                    'Métré et devis quantitatif estimatif',
                    "Rapports d'expertise structurelle",
                    'Accompagnement & Visa CTC',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 py-1.5 bg-surface-container-low px-space-sm"
                    >
                      <span className="material-symbols-outlined text-secondary text-[16px]">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-space-md font-mono-sm text-[11px] text-on-surface-variant opacity-80">
                NORME: DTR BC 2.48 / RPA 99 v2003
              </div>
            </div>

            {/* Category 02: Charpente Métallique (FEATURED INDUSTRIAL) */}
            <div className="lg:col-span-5 bg-primary text-on-primary p-space-lg flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="flex flex-col gap-space-md z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono-sm text-mono-sm px-space-xs py-0.5 bg-secondary text-on-secondary font-semibold">
                    [PÔLE MAJEUR 02]
                  </span>
                  <span className="px-space-xs py-0.5 bg-secondary-container text-primary font-mono-sm text-[10px] font-bold uppercase tracking-wider">
                    Atelier &amp; Pose
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-sm lg:text-headline-md text-on-primary mb-1">
                    Charpente Métallique
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-primary-container">
                    Maîtrise intégrale du cycle de vie des structures métalliques, hangars et
                    entrepôts industriels.
                  </p>
                </div>

                {/* Integrated structural viewport */}
                <div className="w-full h-44 overflow-hidden relative shadow-inner">
                  <ResilientImage
                    src={STITCH_IMAGES.steelFrameworkErection}
                    alt="Détail ossature charpente BET ZRK"
                    fallbackTitle="Charpente Métallique"
                    fallbackCode="FABRICATION & LEVAGE"
                    className="w-full h-full object-cover brightness-90"
                  />
                  <div className="absolute bottom-2 left-2 bg-primary/90 px-2 py-0.5 text-on-primary font-mono-sm text-[10px]">
                    FABRICATION &amp; LEVAGE SUR SITE
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-space-xs font-mono-sm text-mono-sm text-on-primary">
                  <div className="bg-primary-container p-space-xs">· Étude et conception</div>
                  <div className="bg-primary-container p-space-xs">
                    · Calcul &amp; dimensionnement
                  </div>
                  <div className="bg-primary-container p-space-xs">· Plans d&apos;exécution Tekla</div>
                  <div className="bg-primary-container p-space-xs">· Fabrication en usine</div>
                  <div className="bg-primary-container p-space-xs">· Montage &amp; Levage</div>
                  <div className="bg-primary-container p-space-xs">· Bardage &amp; Finitions</div>
                </div>
              </div>

              <div className="pt-space-md z-10">
                <button
                  type="button"
                  onClick={() => onNavigate('charpente-metallique')}
                  className="w-full py-space-sm bg-secondary hover:bg-secondary-container hover:text-primary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider text-center flex items-center justify-center gap-space-xs transition-colors cursor-pointer"
                >
                  <span>Découvrir la charpente métallique</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Category 03: Suivi de Chantier */}
            <div className="lg:col-span-3 bg-surface-container p-space-lg flex flex-col justify-between shadow-sm">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono-sm text-mono-sm px-space-xs py-0.5 bg-surface-container-high text-primary font-semibold">
                    [PÔLE 03]
                  </span>
                  <span className="material-symbols-outlined text-secondary text-[24px]">
                    verified
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-sm text-primary mb-1">
                    Suivi de Chantier
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Présence terrain, vérification de la conformité aux plans et contrôle qualité
                    rigoureux.
                  </p>
                </div>
                <ul className="flex flex-col gap-space-xs font-mono-sm text-mono-sm text-on-surface">
                  {[
                    'Suivi travaux béton armé',
                    'Suivi montage métallique',
                    'Accompagnement technique',
                    'Contrôle ferraillage & coulage',
                    "PV de réception d'étapes",
                  ].map((item) => (
                    <li
                      key={item}
                      className="py-1.5 bg-surface-container-low px-space-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-secondary text-[16px]">
                        done
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-space-md font-mono-sm text-[11px] text-on-surface-variant opacity-80">
                CONTRÔLE QUALITÉ &amp; RÈGLEMENTATION
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FOCUS SPÉCIFIQUE — HANGAR INDUSTRIEL CLÉ EN MAIN */}
      <section className="w-full bg-surface-container-low py-space-xl lg:py-space-2xl" id="focus-hangar">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
            {/* Imagery Section */}
            <div className="lg:col-span-6 flex flex-col gap-space-xs">
              <div className="relative bg-surface shadow-xl overflow-hidden group">
                <div className="absolute top-3 left-3 z-10 bg-primary/90 text-on-primary px-3 py-1 font-mono-sm text-mono-sm">
                  RÉALISATION : HANGAR MULTI-FONCTIONS
                </div>
                <div className="w-full h-80 lg:h-[460px] overflow-hidden">
                  <ResilientImage
                    src={STITCH_IMAGES.completedIndustrialHangar}
                    alt="Vue globale d'un complexe industriel BET ZRK avec aires logistiques"
                    fallbackTitle="Hangar Multi-Fonctions"
                    fallbackCode="CLÉ EN MAIN"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-space-md bg-primary text-on-primary flex flex-wrap items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-xs font-mono-sm text-mono-sm">
                    <span className="material-symbols-outlined text-secondary-container text-[18px]">
                      warehouse
                    </span>
                    <span>Enveloppe métallique &amp; Portails industriels sectionnels</span>
                  </div>
                  <span className="font-mono-sm text-mono-sm text-secondary-fixed">CLÉ EN MAIN</span>
                </div>
              </div>
            </div>

            {/* Specifications & Process Breakdown */}
            <div className="lg:col-span-6 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-[2px] bg-secondary" />
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Solution Industrielle Clé en Main
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Construction de Hangars en Charpente Métallique
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Des structures métalliques conçues pour répondre précisément aux contraintes
                d&apos;exploitation logistique, agroalimentaire et industrielle.
              </p>

              {/* Flow steps */}
              <div className="flex flex-wrap items-center gap-2 pt-space-xs">
                {[
                  '1. Étude & Conception',
                  '2. Calcul RPA/Eurocodes',
                  "3. Plans d'exécution",
                  '4. Fabrication',
                  '5. Montage & Bardage',
                ].map((step, index, arr) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-space-sm py-1 bg-surface-container font-mono-sm text-[12px] text-on-surface">
                      {step}
                    </span>
                    {index < arr.length - 1 && (
                      <span className="text-on-surface-variant" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Technical Specs Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-sm">
                <div className="bg-surface p-space-md shadow-sm">
                  <span className="font-mono-sm text-mono-sm text-secondary font-bold">
                    PORTÉES LIBRES
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Conception sans poteau intermédiaire autorisant des circulations d&apos;engins
                    fluides.
                  </p>
                </div>
                <div className="bg-surface p-space-md shadow-sm">
                  <span className="font-mono-sm text-mono-sm text-secondary font-bold">
                    ENVELOPPE &amp; BARDAGE
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Panneaux sandwich isolants en polyuréthane ou tôle nervurée simple peau.
                  </p>
                </div>
                <div className="bg-surface p-space-md shadow-sm">
                  <span className="font-mono-sm text-mono-sm text-secondary font-bold">
                    STABILITÉ PARASISMIQUE
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Systèmes de contreventement en croix de Saint-André et portiques rigides.
                  </p>
                </div>
                <div className="bg-surface p-space-md shadow-sm">
                  <span className="font-mono-sm text-mono-sm text-secondary font-bold">
                    FONDATIONS ADAPTÉES
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Semelles isolées avec longrines de liaison selon rapport géotechnique.
                  </p>
                </div>
              </div>

              <div className="pt-space-xs flex flex-wrap gap-space-sm">
                <button
                  type="button"
                  onClick={() => scrollToSection('devis')}
                  className="inline-flex items-center gap-space-xs px-space-lg py-space-md bg-secondary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider hover:bg-primary transition-colors shadow cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">engineering</span>
                  <span>Parlons de votre projet</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('charpente-metallique')}
                  className="inline-flex items-center gap-space-xs px-space-lg py-space-md bg-surface text-primary font-mono-sm text-mono-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors shadow-sm cursor-pointer"
                >
                  <span>Dossier technique Charpente</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PORTFOLIO & RÉFÉRENCES VISUELLES */}
      <section className="w-full bg-surface py-space-xl lg:py-space-2xl" id="realisations">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-[2px] bg-secondary" />
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Archives de Référence
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Dossier d&apos;Ouvrages &amp; Chantiers
              </h2>
              <p className="font-mono-sm text-mono-sm text-on-surface-variant">
                Photographies de références de structures et chantiers métalliques issues de notre
                documentation technique.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              className="flex flex-wrap gap-2 font-mono-sm text-mono-sm"
              role="group"
              aria-label="Filtrer les réalisations"
            >
              {(
                [
                  { id: 'all', label: 'Tous les ouvrages' },
                  { id: 'charpente', label: 'Charpente métallique' },
                  { id: 'industriel', label: 'Structures industrielles' },
                  { id: 'geniecivil', label: 'Génie civil' },
                ] as { id: PortfolioCategory; label: string }[]
              ).map((tab) => {
                const isActive = portfolioFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPortfolioFilter(tab.id)}
                    className={`px-space-sm py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div
            className={`grid grid-cols-1 ${
              filteredPortfolio.length === 1
                ? 'md:grid-cols-1 max-w-2xl'
                : filteredPortfolio.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            } gap-gutter-desktop`}
          >
            {filteredPortfolio.map((item) => (
              <div
                key={item.id}
                onClick={() => onInspectProject(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectProject(item);
                  }
                }}
                className="bg-surface-container p-space-md flex flex-col justify-between gap-space-sm shadow-sm hover:shadow-md transition-shadow cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between gap-2 font-mono-sm text-mono-sm text-on-surface-variant">
                    <span>{item.refCode}</span>
                    <span
                      className={`px-space-xs py-0.5 font-semibold whitespace-nowrap ${
                        item.statusHighlight
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : 'bg-surface-container-high text-primary'
                      }`}
                    >
                      {item.statusLabel}
                    </span>
                  </div>

                  <div className="relative h-72 overflow-hidden bg-primary group">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      fallbackCode={item.refCode}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-primary text-on-primary px-space-md py-space-xs font-mono-sm text-mono-sm flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">zoom_in</span>
                        {item.hoverActionLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline-sm text-headline-sm text-primary">{item.title}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-space-xs font-mono-sm text-[11px] text-on-surface-variant opacity-80 border-t border-outline-variant/25">
                  <span>{item.locationLabel}</span>
                  <span>{item.scopeLabel}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Micro Data View */}
          <div className="mt-space-lg bg-surface-container-low p-space-md flex flex-wrap items-center justify-between gap-space-md text-on-surface font-mono-sm text-mono-sm">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary text-[20px]">info</span>
              <span>
                Pour consulter l&apos;ensemble des bordereaux de prix et dossiers d&apos;exécution
                complets, contactez le secrétariat technique.
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('devis')}
              className="text-secondary font-semibold hover:underline cursor-pointer whitespace-nowrap"
            >
              Accéder au formulaire de contact →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: PROCESSUS DE TRAVAIL (TIMELINE) */}
      <section className="w-full bg-surface-container-low py-space-xl lg:py-space-2xl" id="processus">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="flex flex-col gap-space-xs mb-space-xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-[2px] bg-secondary" />
              <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                Workflow Ingénieur
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Une approche structurée à chaque étape
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Du premier cadrage des charges d&apos;exploitation jusqu&apos;à la réception
              définitive des ouvrages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter items-stretch">
            {[
              {
                num: '01',
                title: 'Analyse du besoin',
                desc: 'Relevé sur site, cahier des charges, contraintes du terrain et exigences client.',
                phase: 'Phase : Cadrage',
              },
              {
                num: '02',
                title: 'Étude & Conception',
                desc: "Esquisses d'implantation, choix des profils IPE/HEA et options de franchissement.",
                phase: 'Phase : APS / APD',
              },
              {
                num: '03',
                title: 'Calculs & Dimensionnement',
                desc: 'Modélisation par éléments finis, vérifications au vent NV65 et séisme RPA.',
                phase: 'Phase : Calculs',
              },
              {
                num: '04',
                title: 'Plans & Préparation',
                desc: 'Plans de calepinage, coupes de détails, fiches de débit et visa CTC.',
                phase: 'Phase : Exécution',
              },
              {
                num: '05',
                title: 'Fabrication & Réalisation',
                desc: 'Découpe, soudage certifié, traitement anticorrosion et montage sur site.',
                phase: 'Phase : Chantier',
              },
              {
                num: '06',
                title: 'Suivi & Finitions',
                desc: 'Contrôles de serrage, bardage, étanchéité et réception de fin de chantier.',
                phase: 'Phase : Livraison',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-surface p-space-md flex flex-col justify-between shadow-sm relative"
              >
                <span className="font-mono-lg text-mono-lg text-secondary font-bold tabular-nums">
                  {step.num}
                </span>
                <div className="flex flex-col gap-1 my-space-md">
                  <h3 className="font-headline-sm text-[16px] text-primary">{step.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{step.desc}</p>
                </div>
                <span className="font-mono-sm text-[10px] text-on-surface-variant uppercase">
                  {step.phase}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: SECTION CONVERSION — DEMANDER UN DEVIS */}
      <section className="w-full bg-surface py-space-xl lg:py-space-2xl" id="devis">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
            {/* Contextual guidance on the left */}
            <div className="lg:col-span-4 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-[2px] bg-secondary" />
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Étude Préalable
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Parlez-nous de votre projet.
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Décrivez votre besoin et transmettez les documents nécessaires pour une première
                étude de votre demande par nos ingénieurs.
              </p>
              <div className="bg-surface-container p-space-md flex flex-col gap-space-sm font-mono-sm text-mono-sm text-on-surface">
                <div className="font-bold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]">lock</span>
                  <span>CONFIDENTIALITÉ ASSURÉE</span>
                </div>
                <p className="text-body-sm text-on-surface-variant">
                  Toutes les pièces écrites, plans architecturaux et esquisses restent strictement
                  confidentiels et soumis au secret professionnel du bâtiment.
                </p>
                <div className="pt-space-xs flex flex-col gap-1 text-[11px] text-on-surface-variant">
                  <span>Temps moyen de premier retour : 24 à 48 heures ouvrées.</span>
                  <span>Déplacements possibles sur toutes les wilayas du pays.</span>
                </div>
              </div>
            </div>

            {/* Form Interface on the right */}
            <div className="lg:col-span-8 bg-surface-container-low p-space-lg lg:p-space-xl shadow-md">
              {submittedRef ? (
                <div className="flex flex-col gap-space-md py-space-xl items-center text-center">
                  <div className="w-16 h-16 bg-secondary-container text-primary flex items-center justify-center rounded-full">
                    <span className="material-symbols-outlined text-[36px]">check</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold uppercase">
                      [TRANSMISSION VALIDÉE]
                    </span>
                    <h3 className="font-headline-md text-headline-md text-primary">
                      Votre demande a été enregistrée
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface max-w-lg">
                      Référence dossier :{' '}
                      <strong className="font-mono-sm text-secondary tabular-nums">
                        {submittedRef}
                      </strong>
                      .<br />
                      Notre pôle d&apos;ingénierie étudie vos éléments techniques et prendra contact
                      avec vous dans les plus brefs délais.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-space-md py-space-sm bg-surface-container text-on-surface font-mono-sm text-mono-sm uppercase tracking-wider hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      Transmettre une autre demande
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('direction-back-office')}
                      className="px-space-md py-space-sm bg-primary text-on-primary font-mono-sm text-mono-sm uppercase tracking-wider hover:bg-secondary transition-colors cursor-pointer"
                    >
                      Voir dans l&apos;Espace Direction →
                    </button>
                  </div>
                </div>
              ) : (
                <form className="flex flex-col gap-space-md" onSubmit={handleFormSubmit} noValidate>
                  {formError && (
                    <div
                      role="alert"
                      className="p-space-sm bg-error-container text-on-error-container font-mono-sm text-mono-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">error</span>
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                        htmlFor="full_name"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="full_name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="ex. Mourad Belkacemi"
                        className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                        htmlFor="company"
                      >
                        Entreprise / Organisme
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="ex. SARL Maghreb Logistique"
                        className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                        htmlFor="phone"
                      >
                        Téléphone de contact *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+213 550 00 00 00"
                        className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                        htmlFor="email"
                      >
                        Adresse Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contact@entreprise.dz"
                        className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Prestation Selection */}
                  <div className="flex flex-col gap-1">
                    <span className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold">
                      Type de prestation principale *
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      {AVAILABLE_SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.value);
                        return (
                          <label
                            key={service.id}
                            className={`flex items-center gap-2 p-2.5 cursor-pointer font-mono-sm text-[12px] transition-colors ${
                              checked
                                ? 'bg-surface-container-high text-primary font-semibold'
                                : 'bg-surface hover:bg-surface-container-high text-on-surface'
                            }`}
                          >
                            <input
                              type="checkbox"
                              name="services"
                              value={service.value}
                              checked={checked}
                              onChange={() => toggleService(service.value)}
                              className="accent-secondary"
                            />
                            <span>{service.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-1">
                    <label
                      className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                      htmlFor="location"
                    >
                      Localisation du projet (Wilaya / Commune) *
                    </label>
                    <input
                      id="location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="ex. Blida (Beni Mered), Boumerdès, Alger..."
                      className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label
                      className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold"
                      htmlFor="project_details"
                    >
                      Description du projet &amp; dimensions approximatives (Longueur, Largeur,
                      Hauteur sous sablière)
                    </label>
                    <textarea
                      id="project_details"
                      rows={4}
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      placeholder="Précisez la superficie souhaitée (ex: 1200 m²), la typologie d'activité (stockage, agroalimentaire, atelier) et les délais visés..."
                      className="p-space-sm bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    />
                  </div>

                  {/* Interactive Document Upload Dropzone */}
                  <div className="flex flex-col gap-1">
                    <span className="font-mono-sm text-mono-sm uppercase text-on-surface font-semibold">
                      Plans de masse, croquis ou esquisses (Optionnel)
                    </span>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragOver(true);
                      }}
                      onDragLeave={() => setIsDragOver(false)}
                      onDrop={handleDrop}
                      className={`p-space-md bg-surface border-2 border-dashed transition-colors text-center cursor-pointer flex flex-col items-center justify-center gap-2 ${
                        isDragOver
                          ? 'border-secondary bg-surface-container-low'
                          : 'border-outline-variant hover:border-secondary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[32px] text-secondary">
                        cloud_upload
                      </span>
                      <span className="font-mono-sm text-mono-sm text-primary">
                        Glissez vos fichiers ou cliquez pour sélectionner (PDF, DWG, JPG jusqu&apos;à
                        25 Mo)
                      </span>
                      <span
                        className={`font-mono-sm text-[11px] ${
                          attachedFiles.length > 0 ? 'text-secondary font-semibold' : 'text-on-surface-variant'
                        }`}
                      >
                        {attachedFiles.length > 0
                          ? `${attachedFiles.length} fichier(s) prêt(s) pour la transmission`
                          : 'Aucun document joint pour le moment'}
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.dwg,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>

                    {attachedFiles.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {attachedFiles.map((file, idx) => (
                          <div
                            key={`${file.name}-${idx}`}
                            className="flex items-center gap-2 bg-surface px-3 py-1.5 font-mono-sm text-[11px] text-primary shadow-sm"
                          >
                            <span className="material-symbols-outlined text-secondary text-[14px]">
                              description
                            </span>
                            <span>
                              {file.name} ({file.sizeLabel})
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveFile(idx)}
                              aria-label={`Retirer ${file.name}`}
                              className="text-on-surface-variant hover:text-error cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]">close</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-space-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-space-md">
                    <span className="font-mono-sm text-[11px] text-on-surface-variant">
                      En soumettant ce formulaire, vous recevrez un récépissé de transmission
                      officiel.
                    </span>
                    <button
                      type="submit"
                      className="px-space-xl py-space-md bg-secondary hover:bg-primary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-space-xs shadow cursor-pointer whitespace-nowrap"
                    >
                      <span>Envoyer ma demande</span>
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT & COORDONNÉES BLIDA */}
      <section className="w-full bg-primary-container text-on-primary py-space-xl lg:py-space-2xl" id="contact">
        <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
            {/* Contact Coordinates */}
            <div className="lg:col-span-6 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-[2px] bg-secondary-container" />
                <span className="font-label-caps text-label-caps uppercase text-secondary-container tracking-widest font-semibold">
                  Permanence &amp; Direction
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-primary">
                Siège &amp; Équipe d&apos;Ingénierie à Blida
              </h2>
              <p className="font-body-lg text-body-lg text-on-primary-container">
                Nos bureaux d&apos;études et notre équipe technique sont joignables directement pour
                toute demande de renseignements, faisabilité préliminaire ou consultation
                d&apos;appel d&apos;offres.
              </p>

              <div className="flex flex-col gap-space-sm pt-space-xs">
                <a
                  className="flex items-center gap-space-md p-space-sm bg-tertiary hover:bg-secondary-container hover:text-primary transition-colors text-on-primary group shadow-sm"
                  href="tel:+213655245707"
                >
                  <span className="material-symbols-outlined text-secondary-container group-hover:text-primary text-[24px]">
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono-sm text-[11px] text-on-tertiary-container group-hover:text-primary">
                      DIRECTION TECHNIQUE / LIGNE 1
                    </span>
                    <span className="font-headline-sm text-headline-sm tracking-wide tabular-nums">
                      +213 (0) 655 24 57 07
                    </span>
                  </div>
                </a>

                <a
                  className="flex items-center gap-space-md p-space-sm bg-tertiary hover:bg-secondary-container hover:text-primary transition-colors text-on-primary group shadow-sm"
                  href="tel:+213552145584"
                >
                  <span className="material-symbols-outlined text-secondary-container group-hover:text-primary text-[24px]">
                    phone_iphone
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono-sm text-[11px] text-on-tertiary-container group-hover:text-primary">
                      CHARPENTE &amp; CHANTIERS / LIGNE 2
                    </span>
                    <span className="font-headline-sm text-headline-sm tracking-wide tabular-nums">
                      +213 (0) 552 14 55 84
                    </span>
                  </div>
                </a>

                <a
                  className="flex items-center gap-space-md p-space-sm bg-tertiary hover:bg-secondary-container hover:text-primary transition-colors text-on-primary group shadow-sm"
                  href="mailto:BETZRK@OUTLOOK.FR"
                >
                  <span className="material-symbols-outlined text-secondary-container group-hover:text-primary text-[24px]">
                    mail
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono-sm text-[11px] text-on-tertiary-container group-hover:text-primary">
                      COURRIEL OFFICIEL
                    </span>
                    <span className="font-headline-sm text-headline-sm tracking-wide">
                      BETZRK@OUTLOOK.FR
                    </span>
                  </div>
                </a>
              </div>

              <div className="pt-space-sm flex flex-wrap gap-space-sm items-center">
                <a
                  className="px-space-lg py-space-sm bg-secondary hover:bg-secondary-container hover:text-primary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider flex items-center gap-space-xs transition-colors shadow"
                  href="https://wa.me/213552145584"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Liaison WhatsApp Directe</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('direction-back-office')}
                  className="px-space-md py-space-sm bg-primary/60 text-on-primary-container hover:text-on-primary font-mono-sm text-mono-sm uppercase tracking-wider flex items-center gap-space-xs transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
                  <span>Portail Back-Office / Démo</span>
                </button>
              </div>
            </div>

            {/* Geographic Data Matrix / Location Blueprint */}
            <div className="lg:col-span-6 bg-tertiary p-space-lg shadow-xl flex flex-col gap-space-md">
              <div className="flex items-center justify-between font-mono-sm text-mono-sm">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-container text-[18px]">
                    location_on
                  </span>
                  <span className="text-on-primary font-semibold">ANCRAGE WILAYA 09 — BLIDA</span>
                </div>
                <span className="text-on-tertiary-container">[ZONE SÉISMIQUE III]</span>
              </div>

              {/* Stylized Engineering SVG Grid representing Cartography */}
              <div className="relative w-full h-56 bg-primary-container p-space-md flex flex-col justify-between overflow-hidden shadow-inner">
                <svg
                  className="absolute inset-0 w-full h-full opacity-10 text-on-primary pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="grid-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path
                        d="M 30 0 L 0 0 0 30"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                </svg>

                <div className="relative z-10 flex justify-between items-start font-mono-sm text-[11px] text-on-primary-container">
                  <div>
                    <span>ZONE INDUSTRIELLE &amp; MÉTROPOLITAINE</span>
                    <br />
                    <span>AXE BLIDA - BOUFARIK - ALGER</span>
                  </div>
                  <span className="px-2 py-0.5 bg-secondary-container text-primary font-bold">
                    RAYONNEMENT NATIONAL
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center flex flex-col items-center justify-center">
                  <div className="w-8 h-8 rounded-full border border-secondary-container flex items-center justify-center mb-1">
                    <div className="w-3 h-3 bg-secondary-container rounded-full" />
                  </div>
                  <span className="font-headline-sm text-headline-sm text-on-primary font-bold">
                    BLIDA, ALGÉRIE
                  </span>
                  <span className="font-mono-sm text-mono-sm text-secondary-container">
                    Bureau d&apos;Études &amp; Travaux de Bâtiment ZRK
                  </span>
                </div>

                <div className="relative z-10 flex justify-between items-end font-mono-sm text-[10px] text-on-primary-container tabular-nums">
                  <span>COORDONNÉES: 36.4702° N, 2.8288° E</span>
                  <span>ALT: 260m</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-sm font-mono-sm text-mono-sm">
                <div className="bg-primary-container p-space-sm">
                  <span className="text-on-primary-container text-[11px] block">
                    CHAMPS D&apos;ACTION :
                  </span>
                  <span className="text-on-primary font-semibold">
                    Blida, Centre &amp; Ensemble des wilayas
                  </span>
                </div>
                <div className="bg-primary-container p-space-sm">
                  <span className="text-on-primary-container text-[11px] block">
                    INTERLOCUTEUR :
                  </span>
                  <span className="text-on-primary font-semibold">Direction Technique BET</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
