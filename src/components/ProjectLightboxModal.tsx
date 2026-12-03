import { useEffect } from 'react';
import { PortfolioItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onRequestQuote: (item: PortfolioItem) => void;
}

export function ProjectLightboxModal({
  item,
  onClose,
  onRequestQuote,
}: ProjectLightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-surface text-on-surface shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="bg-primary text-on-primary px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono-sm text-mono-sm">
            <span className="text-secondary-container font-semibold">{item.refCode}</span>
            <span className="hidden sm:inline text-on-primary-container">·</span>
            <span className="hidden sm:inline text-primary-fixed">{item.locationLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche technique"
            className="w-9 h-9 bg-primary-container hover:bg-secondary text-on-primary flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-tertiary relative min-h-[260px] lg:min-h-[420px]">
            <ResilientImage
              src={item.imageUrl}
              alt={item.imageAlt}
              fallbackTitle={item.title}
              fallbackCode={item.refCode}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-primary/90 text-on-primary px-3 py-1 font-mono-sm text-mono-sm">
              {item.statusLabel}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="font-mono-sm text-mono-sm text-secondary uppercase font-semibold">
                {item.scopeLabel}
              </div>
              <h3 id="modal-project-title" className="font-headline-md text-headline-md text-primary">
                {item.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{item.description}</p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {item.specs.map((spec) => (
                  <div key={spec.label} className="bg-surface-container-low p-3">
                    <span className="font-mono-sm text-[10px] text-on-surface-variant uppercase block">
                      {spec.label}
                    </span>
                    <span className="font-headline-sm text-[16px] text-primary font-semibold tabular-nums">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-surface-container p-3 font-mono-sm text-mono-sm text-on-surface">
                <span className="text-on-surface-variant block text-[10px] uppercase mb-1">
                  Référentiel réglementaire appliqué
                </span>
                <span className="font-semibold">{item.norms}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-outline-variant/30">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-surface-container text-on-surface font-mono-sm text-mono-sm uppercase hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote(item)}
                className="px-5 py-2.5 bg-secondary text-on-secondary font-headline-sm text-mono-sm uppercase tracking-wider hover:bg-primary transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">architecture</span>
                <span>Étudier un projet similaire</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
