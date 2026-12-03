import { useState } from 'react';
import { AppRoute } from '../types';

interface HeaderProps {
  activeRoute: AppRoute;
  activeSection: string;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  quoteCount?: number;
}

export function Header({ activeRoute, activeSection, onNavigate, quoteCount = 0 }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: AppRoute; sectionId?: string; key: string }[] = [
    { label: 'Accueil', route: 'accueil', key: 'accueil' },
    { label: 'Nos expertises', route: 'accueil', sectionId: 'expertises', key: 'expertises' },
    {
      label: 'Charpente métallique',
      route: 'charpente-metallique',
      key: 'charpente-metallique',
    },
    { label: 'Nos réalisations', route: 'accueil', sectionId: 'realisations', key: 'realisations' },
    { label: 'Processus', route: 'accueil', sectionId: 'processus', key: 'processus' },
    { label: 'À propos', route: 'accueil', sectionId: 'a-propos', key: 'a-propos' },
    { label: 'Contact', route: 'accueil', sectionId: 'contact', key: 'contact' },
  ];

  const isNavActive = (item: (typeof navItems)[number]) => {
    if (activeRoute === 'charpente-metallique') {
      return item.key === 'charpente-metallique';
    }
    if (activeRoute === 'direction-back-office') {
      return false;
    }
    if (item.sectionId) {
      return activeSection === item.sectionId;
    }
    return activeSection === '' || activeSection === 'accueil';
  };

  const handleNavClick = (route: AppRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/25">
      <div className="h-20 w-full px-margin md:px-margin-tablet lg:px-8 xl:px-margin-desktop flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('accueil')}
            className="flex flex-col text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-mono-sm text-mono-sm text-on-surface-variant">+36°28&apos;N</span>
              <span className="font-headline-sm text-headline-sm tracking-tight text-primary font-bold">
                BET ZRK
              </span>
            </div>
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest whitespace-nowrap">
              Bureau d&apos;Études &amp; Travaux
            </span>
          </button>
          <span className="hidden 2xl:inline-block font-mono-sm text-mono-sm text-on-surface-variant opacity-50 whitespace-nowrap shrink-0">
            | REF: ALG-DZ-09
          </span>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1 xl:gap-2 font-mono-sm text-mono-sm uppercase tracking-wider"
        >
          {navItems.map((item) => {
            const active = isNavActive(item);
            return (
              <button
                key={item.key}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavClick(item.route, item.sectionId)}
                className={`px-2 xl:px-2.5 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  active
                    ? 'text-on-surface font-semibold bg-surface-container'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2.5 xl:gap-4 shrink-0">
          <a
            href="tel:+213552145584"
            className="hidden 2xl:flex items-center gap-1 font-mono-sm text-mono-sm text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">call</span>
            <span className="tabular-nums">+213 552 14 55 84</span>
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('accueil', 'devis')}
            className="hidden sm:flex px-3 xl:px-4 py-2 bg-secondary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider hover:bg-primary transition-colors items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-[16px]">architecture</span>
            <span>Demander un devis</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('direction-back-office')}
            title="Accès Espace Direction / Back-Office Démo"
            aria-label="Accès Espace Direction / Back-Office Démo"
            className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
              activeRoute === 'direction-back-office'
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary text-on-primary hover:bg-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
            {quoteCount > 0 && (
              <span className="sr-only">{quoteCount} dossiers actifs</span>
            )}
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 flex items-center justify-center bg-surface-container text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant/40 px-margin py-space-md shadow-lg">
          <div className="flex flex-col gap-1 font-mono-sm text-mono-sm uppercase tracking-wider">
            {navItems.map((item) => {
              const active = isNavActive(item);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.route, item.sectionId)}
                  className={`w-full text-left px-space-md py-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-surface-container text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-outline-variant/30 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('accueil', 'devis')}
                className="w-full py-3 bg-secondary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">architecture</span>
                <span>Demander un devis</span>
              </button>
              <a
                href="tel:+213552145584"
                className="w-full py-2.5 bg-surface-container text-primary flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                <span className="tabular-nums">+213 552 14 55 84</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
