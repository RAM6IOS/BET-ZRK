export type AppRoute = 'accueil' | 'charpente-metallique' | 'direction-back-office';

export type PortfolioCategory = 'all' | 'charpente' | 'industriel' | 'geniecivil';

export interface PortfolioItem {
  id: string;
  refCode: string;
  statusLabel: string;
  statusHighlight?: boolean;
  category: Exclude<PortfolioCategory, 'all'>;
  imageUrl: string;
  imageAlt: string;
  hoverActionLabel: string;
  title: string;
  description: string;
  locationLabel: string;
  scopeLabel: string;
  specs: {
    label: string;
    value: string;
  }[];
  norms: string;
}

export type QuoteStatus = 'Nouveau' | 'En étude' | 'Devis transmis' | 'Validé';

export interface QuoteSubmission {
  id: string;
  refNumber: string;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  services: string[];
  location: string;
  projectDetails: string;
  attachedFiles: { name: string; sizeLabel: string }[];
  submittedAt: string;
  status: QuoteStatus;
}
