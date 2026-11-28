import type { TranslationKey } from '../i18n/translations';

export interface Certification {
  id: string;
  icon: string;
  iconBg: 'cert-fullstack' | 'cert-frontend' | 'cert-ai' | 'cert-honor';
  typeKey: TranslationKey;
  badgeVariant: 'diploma' | 'cert' | 'honor';
  titleKey: TranslationKey;
  issuerKey: TranslationKey;
  pdfUrl: string | null;
}

export const certifications: Certification[] = [
  {
    id: 'fullstack',
    icon: 'fa-solid fa-layer-group',
    iconBg: 'cert-fullstack',
    typeKey: 'about.cert3_type',
    badgeVariant: 'diploma',
    titleKey: 'about.cert3_title',
    issuerKey: 'about.cert3_issuer',
    pdfUrl: '/assets/docs/Diplomado Fundamentos de Full Stack.pdf',
  },
  {
    id: 'frontend',
    icon: 'fa-solid fa-code',
    iconBg: 'cert-frontend',
    typeKey: 'about.cert1_type',
    badgeVariant: 'cert',
    titleKey: 'about.cert1_title',
    issuerKey: 'about.cert1_issuer',
    pdfUrl: null,
  },
  {
    id: 'ai',
    icon: 'fa-solid fa-robot',
    iconBg: 'cert-ai',
    typeKey: 'about.cert2_type',
    badgeVariant: 'cert',
    titleKey: 'about.cert2_title',
    issuerKey: 'about.cert2_issuer',
    pdfUrl: null,
  },
  {
    id: 'microsoft-ai',
    icon: 'fa-solid fa-brain',
    iconBg: 'cert-ai',
    typeKey: 'about.cert4_type',
    badgeVariant: 'cert',
    titleKey: 'about.cert4_title',
    issuerKey: 'about.cert4_issuer',
    pdfUrl: null,
  },
];

/** Honorary recognitions (reconocimientos) — rendered in their own "Reconocimientos" card, above
 *  the certifications, because they are awards granted for work done, not courses completed. */
export const honors: Certification[] = [
  {
    id: 'honor-congreso',
    icon: 'fa-solid fa-award',
    iconBg: 'cert-honor',
    typeKey: 'about.honor_type',
    badgeVariant: 'honor',
    titleKey: 'about.honor1_title',
    issuerKey: 'about.honor_issuer',
    pdfUrl: '/assets/docs/reconocimiento-sena-sitio-congreso-2026.pdf',
  },
  {
    id: 'honor-desempeno',
    icon: 'fa-solid fa-graduation-cap',
    iconBg: 'cert-honor',
    typeKey: 'about.honor_type',
    badgeVariant: 'honor',
    titleKey: 'about.honor2_title',
    issuerKey: 'about.honor_issuer',
    pdfUrl: '/assets/docs/reconocimiento-sena-desempeno-destacado-adso.pdf',
  },
];
