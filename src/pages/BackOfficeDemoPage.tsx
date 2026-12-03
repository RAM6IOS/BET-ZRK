import { useState } from 'react';
import { AppRoute, QuoteStatus, QuoteSubmission } from '../types';

interface BackOfficeDemoPageProps {
  submissions: QuoteSubmission[];
  onUpdateStatus: (id: string, status: QuoteStatus) => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const STATUS_OPTIONS: QuoteStatus[] = ['Nouveau', 'En étude', 'Devis transmis', 'Validé'];

export function BackOfficeDemoPage({
  submissions,
  onUpdateStatus,
  onNavigate,
}: BackOfficeDemoPageProps) {
  const [statusFilter, setStatusFilter] = useState<'Tous' | QuoteStatus>('Tous');
  const [selectedId, setSelectedId] = useState<string>(submissions[0]?.id ?? '');

  const filtered =
    statusFilter === 'Tous'
      ? submissions
      : submissions.filter((s) => s.status === statusFilter);

  const selectedSubmission =
    submissions.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const newCount = submissions.filter((s) => s.status === 'Nouveau').length;
  const studyCount = submissions.filter((s) => s.status === 'En étude').length;
  const sentCount = submissions.filter((s) => s.status === 'Devis transmis').length;

  const getStatusStyle = (status: QuoteStatus) => {
    switch (status) {
      case 'Nouveau':
        return 'bg-secondary-fixed text-on-secondary-fixed';
      case 'En étude':
        return 'bg-primary-fixed text-on-primary-fixed';
      case 'Devis transmis':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';
      case 'Validé':
        return 'bg-secondary text-on-secondary';
    }
  };

  return (
    <div className="w-full bg-surface min-h-screen py-space-xl px-margin md:px-margin-tablet lg:px-margin-desktop">
      <div className="w-full flex flex-col gap-space-lg">
        {/* Top Breadcrumb & Context Bar */}
        <div className="w-full flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low px-space-md py-space-xs">
          <div className="flex items-center gap-space-xs font-mono-sm text-mono-sm text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('accueil')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              ACCUEIL PUBLIC
            </button>
            <span>/</span>
            <span className="text-primary font-semibold">[ESPACE DIRECTION — BACK-OFFICE DÉMO]</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'devis')}
            className="font-mono-sm text-mono-sm text-secondary font-semibold hover:underline cursor-pointer"
          >
            + Simuler une nouvelle demande client
          </button>
        </div>

        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-2">
            <span className="font-mono-sm text-mono-sm text-secondary uppercase tracking-widest font-semibold">
              CONSOLE ADMINISTRATIVE BET ZRK · BLIDA (09)
            </span>
            <h1 className="font-headline-lg text-headline-lg text-primary">
              Gestion des Demandes d&apos;Études &amp; Devis
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Suivi centralisé des consultations entrantes, pièces jointes (DWG/PDF) et attribution
              des statuts techniques par la Direction.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-space-sm tabular-nums">
            <div className="bg-surface-container p-space-md">
              <span className="font-mono-sm text-[10px] text-on-surface-variant uppercase block">
                NOUVEAUX
              </span>
              <span className="font-headline-md text-headline-sm text-secondary font-bold">
                {newCount}
              </span>
            </div>
            <div className="bg-surface-container p-space-md">
              <span className="font-mono-sm text-[10px] text-on-surface-variant uppercase block">
                EN ÉTUDE RPA
              </span>
              <span className="font-headline-md text-headline-sm text-primary font-bold">
                {studyCount}
              </span>
            </div>
            <div className="bg-surface-container p-space-md">
              <span className="font-mono-sm text-[10px] text-on-surface-variant uppercase block">
                DEVIS TRANSMIS
              </span>
              <span className="font-headline-md text-headline-sm text-primary font-bold">
                {sentCount}
              </span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-space-md bg-surface-container-low p-space-sm">
          <div className="flex flex-wrap gap-2 font-mono-sm text-mono-sm">
            {(['Tous', ...STATUS_OPTIONS] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-space-sm py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === status
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <span className="font-mono-sm text-mono-sm text-on-surface-variant tabular-nums">
            {filtered.length} dossier(s) affiché(s)
          </span>
        </div>

        {/* Main Master-Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* Submissions List */}
          <div className="lg:col-span-7 bg-surface-container-low shadow-sm overflow-x-auto">
            {filtered.length === 0 ? (
              <div className="p-space-xl text-center font-mono-sm text-mono-sm text-on-surface-variant">
                Aucun dossier correspondant à ce statut.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-on-primary font-mono-sm text-mono-sm uppercase">
                    <th className="p-space-sm">RÉFÉRENCE</th>
                    <th className="p-space-sm">MAÎTRE D&apos;OUVRAGE</th>
                    <th className="p-space-sm">WILAYA</th>
                    <th className="p-space-sm">STATUT</th>
                  </tr>
                </thead>
                <tbody className="font-body-sm text-body-sm">
                  {filtered.map((item) => {
                    const isSelected = selectedSubmission?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedId(item.id)}
                        className={`cursor-pointer transition-colors border-b border-outline-variant/25 ${
                          isSelected
                            ? 'bg-surface-container-high'
                            : 'bg-surface hover:bg-surface-container'
                        }`}
                      >
                        <td className="p-space-sm font-mono-sm text-mono-sm text-primary font-semibold tabular-nums whitespace-nowrap">
                          {item.refNumber}
                        </td>
                        <td className="p-space-sm">
                          <div className="font-semibold text-primary">{item.fullName}</div>
                          <div className="text-on-surface-variant text-[12px]">
                            {item.company || 'Particulier / Maître d’ouvrage'}
                          </div>
                        </td>
                        <td className="p-space-sm text-on-surface-variant">{item.location}</td>
                        <td className="p-space-sm">
                          <span
                            className={`inline-block px-2 py-0.5 font-mono-sm text-[10px] font-semibold whitespace-nowrap ${getStatusStyle(
                              item.status,
                            )}`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          {/* Selected Dossier Detail Panel */}
          <div className="lg:col-span-5 bg-surface-container p-space-lg shadow-sm flex flex-col gap-space-md">
            {selectedSubmission ? (
              <>
                <div className="flex items-start justify-between gap-2 pb-space-sm border-b border-outline-variant/30">
                  <div>
                    <span className="font-mono-sm text-mono-sm text-secondary font-semibold tabular-nums">
                      {selectedSubmission.refNumber}
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-primary">
                      {selectedSubmission.fullName}
                    </h2>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {selectedSubmission.company || 'Maître d’ouvrage indépendant'} ·{' '}
                      {selectedSubmission.location}
                    </span>
                  </div>
                  <span className="font-mono-sm text-[11px] text-on-surface-variant tabular-nums">
                    {selectedSubmission.submittedAt}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm font-mono-sm text-mono-sm tabular-nums">
                  <div className="bg-surface p-space-sm">
                    <span className="text-[10px] text-on-surface-variant block">TÉLÉPHONE</span>
                    <a
                      href={`tel:${selectedSubmission.phone}`}
                      className="text-primary font-semibold hover:text-secondary"
                    >
                      {selectedSubmission.phone}
                    </a>
                  </div>
                  <div className="bg-surface p-space-sm">
                    <span className="text-[10px] text-on-surface-variant block">COURRIEL</span>
                    <a
                      href={`mailto:${selectedSubmission.email}`}
                      className="text-primary font-semibold hover:text-secondary break-all"
                    >
                      {selectedSubmission.email}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="font-mono-sm text-[11px] text-on-surface-variant uppercase block mb-1">
                    Prestations demandées
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono-sm text-[11px]">
                    {selectedSubmission.services.map((srv) => (
                      <span key={srv} className="bg-surface px-2.5 py-1 text-primary font-medium">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-mono-sm text-[11px] text-on-surface-variant uppercase block mb-1">
                    Programme &amp; Dimensions
                  </span>
                  <p className="bg-surface p-space-sm font-body-sm text-body-sm text-on-surface">
                    {selectedSubmission.projectDetails ||
                      'Aucune description dimensionnelle complémentaire fournie.'}
                  </p>
                </div>

                <div>
                  <span className="font-mono-sm text-[11px] text-on-surface-variant uppercase block mb-1">
                    Pièces techniques jointes
                  </span>
                  {selectedSubmission.attachedFiles.length === 0 ? (
                    <span className="font-mono-sm text-[11px] text-on-surface-variant">
                      Aucun fichier transmis
                    </span>
                  ) : (
                    <div className="flex flex-col gap-1">
                      {selectedSubmission.attachedFiles.map((file) => (
                        <div
                          key={file.name}
                          className="bg-surface px-3 py-1.5 flex items-center justify-between font-mono-sm text-[11px]"
                        >
                          <span className="flex items-center gap-1.5 text-primary">
                            <span className="material-symbols-outlined text-secondary text-[15px]">
                              attach_file
                            </span>
                            {file.name}
                          </span>
                          <span className="text-on-surface-variant tabular-nums">
                            {file.sizeLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-space-sm border-t border-outline-variant/30 flex flex-col gap-2">
                  <span className="font-mono-sm text-[11px] text-on-surface-variant uppercase">
                    Mettre à jour l&apos;avancement du dossier
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {STATUS_OPTIONS.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => onUpdateStatus(selectedSubmission.id, status)}
                        className={`py-2 px-2 font-mono-sm text-[11px] transition-colors cursor-pointer ${
                          selectedSubmission.status === status
                            ? 'bg-secondary text-on-secondary font-semibold'
                            : 'bg-surface hover:bg-surface-container-high text-on-surface'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="py-12 text-center font-mono-sm text-mono-sm text-on-surface-variant">
                Sélectionnez un dossier dans la liste pour consulter ses détails techniques.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
