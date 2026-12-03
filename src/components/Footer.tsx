import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-surface-container text-on-surface pt-space-2xl pb-space-xl border-t border-outline-variant/25">
      <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-desktop">
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs">
            <span className="font-mono-sm text-mono-sm text-on-surface-variant">[DIR-09]</span>
            <span className="font-headline-sm text-headline-sm text-primary">BET ZRK</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            BET ZRK — ENTREPRISE TRAVAUX BÂTIMENT ZRK. Bureau d&apos;ingénierie structurelle, calculs
            parasismiques RPA, conception charpente métallique et pilotage de chantiers civils
            &amp; industriels.
          </p>
          <div className="flex items-center gap-space-xs font-mono-sm text-mono-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">location_on</span>
            <span>Blida, Algérie (Wilaya 09) — Échelle Nationale</span>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-space-sm">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider font-semibold">
            Cadre Technique &amp; Lignes
          </span>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'expertises')}
            className="text-left font-mono-sm text-mono-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors"
          >
            Études Techniques &amp; Génie Civil
          </button>
          <button
            type="button"
            onClick={() => onNavigate('charpente-metallique')}
            className="text-left font-mono-sm text-mono-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors"
          >
            Charpente Métallique &amp; Chaudronnerie
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'realisations')}
            className="text-left font-mono-sm text-mono-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors"
          >
            Réalisations Industrielles &amp; Tertiaires
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'processus')}
            className="text-left font-mono-sm text-mono-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors"
          >
            Normes Eurocodes &amp; DTR Algérien
          </button>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-space-sm">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider font-semibold">
            Permanence de Liaison
          </span>
          <div className="font-mono-sm text-mono-sm text-on-surface flex flex-col gap-space-xs tabular-nums">
            <a href="tel:+213655245707" className="hover:text-secondary transition-colors">
              Tél 1 : +213 (0) 655 24 57 07
            </a>
            <a href="tel:+213552145584" className="hover:text-secondary transition-colors">
              Tél 2 : +213 (0) 552 14 55 84
            </a>
            <a href="mailto:BETZRK@OUTLOOK.FR" className="hover:text-secondary transition-colors">
              Email : BETZRK@OUTLOOK.FR
            </a>
          </div>
          <div className="pt-space-xs">
            <a
              className="inline-flex items-center gap-space-xs px-space-md py-space-xs bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-mono-sm text-mono-sm transition-colors"
              href="https://wa.me/213552145584"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-[16px]">chat</span>
              <span>WhatsApp Direct Direction</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-space-sm">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider font-semibold">
            Système &amp; Accès
          </span>
          <button
            type="button"
            onClick={() => onNavigate('direction-back-office')}
            className="inline-flex items-start text-left gap-space-xs font-mono-sm text-mono-sm text-on-surface hover:text-secondary cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] shrink-0 mt-0.5">lock</span>
            <span>Accès Espace Direction / Back-Office Démo</span>
          </button>
          <span className="font-mono-sm text-mono-sm text-on-surface-variant opacity-75">
            Console administrative BET
          </span>
        </div>
      </div>

      <div className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop mt-space-xl pt-space-lg border-t border-outline-variant/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md font-mono-sm text-mono-sm text-on-surface-variant">
        <div className="flex flex-col gap-space-xs">
          <p>© 2025 BET ZRK — Tous droits réservés.</p>
          <p className="text-[10px] text-on-surface-variant opacity-75 max-w-2xl">
            Avis de discrétion &amp; propriété intellectuelle : Les représentations graphiques,
            dossiers d&apos;exécution et photographies de chantiers sont protégés par le secret
            professionnel et les conventions de maîtrise d&apos;œuvre en vigueur.
          </p>
        </div>
        <div className="flex items-center gap-space-md tabular-nums">
          <span className="font-mono-sm text-mono-sm">LAT: 36.4702° N / LON: 2.8288° E</span>
        </div>
      </div>
    </footer>
  );
}
