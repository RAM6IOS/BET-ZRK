/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { INITIAL_QUOTE_SUBMISSIONS } from './data/betZrkData';
import { AccueilPage } from './pages/AccueilPage';
import { BackOfficeDemoPage } from './pages/BackOfficeDemoPage';
import { CharpenteMetalliquePage } from './pages/CharpenteMetalliquePage';
import { AppRoute, PortfolioItem, QuoteStatus, QuoteSubmission } from './types';

const STORAGE_KEY = 'bet_zrk_quote_submissions_v1';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>('accueil');
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [inspectedProject, setInspectedProject] = useState<PortfolioItem | null>(null);
  const [prefilledNote, setPrefilledNote] = useState<string>('');
  const [submissions, setSubmissions] = useState<QuoteSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteSubmission[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial seeded dossiers
    }
    return INITIAL_QUOTE_SUBMISSIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions]);

  const handleNavigate = (route: AppRoute, sectionId?: string, prefill?: string) => {
    if (prefill !== undefined) {
      setPrefilledNote(prefill);
    }
    setActiveRoute(route);
    setActiveSection(sectionId || route);

    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  const handleSubmitQuote = (
    payload: Omit<QuoteSubmission, 'id' | 'refNumber' | 'submittedAt' | 'status'>,
  ) => {
    const randomDigits = Math.floor(100 + Math.random() * 900);
    const refNumber = `BET-ZRK-2025-${randomDigits}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate(),
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;

    const newSubmission: QuoteSubmission = {
      ...payload,
      id: `q-${Date.now()}`,
      refNumber,
      submittedAt: formattedDate,
      status: 'Nouveau',
    };

    setSubmissions((prev) => [newSubmission, ...prev]);
    return refNumber;
  };

  const handleUpdateStatus = (id: string, status: QuoteStatus) => {
    setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const handleRequestQuoteFromModal = (item: PortfolioItem) => {
    setInspectedProject(null);
    handleNavigate(
      'accueil',
      'devis',
      `Demande d'étude similaire à la référence ${item.refCode} (${item.title}).`,
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        activeSection={activeSection}
        onNavigate={(route, sectionId) => handleNavigate(route, sectionId)}
        quoteCount={submissions.length}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        {activeRoute === 'accueil' && (
          <AccueilPage
            key={prefilledNote ? `prefill-${prefilledNote.slice(0, 20)}` : 'default'}
            onNavigate={handleNavigate}
            onInspectProject={(item) => setInspectedProject(item)}
            onSubmitQuote={handleSubmitQuote}
            prefilledNote={prefilledNote}
          />
        )}

        {activeRoute === 'charpente-metallique' && (
          <CharpenteMetalliquePage
            onNavigate={handleNavigate}
            onInspectProject={(item) => setInspectedProject(item)}
          />
        )}

        {activeRoute === 'direction-back-office' && (
          <BackOfficeDemoPage
            submissions={submissions}
            onUpdateStatus={handleUpdateStatus}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={(route, sectionId) => handleNavigate(route, sectionId)} />

      <ProjectLightboxModal
        item={inspectedProject}
        onClose={() => setInspectedProject(null)}
        onRequestQuote={handleRequestQuoteFromModal}
      />
    </div>
  );
}
