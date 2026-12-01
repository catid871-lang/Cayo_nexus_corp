import type { Language } from './brand';

export type ProjectStatus =
  | 'Available'
  | 'In Development'
  | 'Experimental'
  | 'Coming Soon';

export type ProjectCategoryKey =
  | 'all'
  | 'digital-products'
  | 'ai-automation'
  | 'access-events';

export type ProjectVisualKind =
  | { type: 'photo'; src: string; alt: Record<Language, string> }
  | { type: 'plate'; variant: 'bks' | 'ticket' | 'invitations'; alt: Record<Language, string> };

export interface ProjectItem {
  id: string;
  name: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  category: Record<Language, string>;
  description: Record<Language, string>;
  extendedBrief: Record<Language, string>;
  /**
   * Editable project status.
   * Keep `null` while unconfirmed so unverified statuses are never displayed automatically.
   * Allowed values when confirmed: 'Available' | 'In Development' | 'Experimental' | 'Coming Soon'
   */
  status: ProjectStatus | null;
  /**
   * Official discovery URL. Keep `null` unless a real live URL is available.
   */
  url: string | null;
  visual: ProjectVisualKind;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cyclea',
    name: 'Cyclea',
    categoryKey: 'digital-products',
    category: {
      en: 'Digital Health & Companion App',
      fr: 'Santé numérique & accompagnement',
    },
    description: {
      en: 'Menstrual cycle tracking application and intelligent personal guidance.',
      fr: 'Application de suivi du cycle menstruel et accompagnement intelligent.',
    },
    extendedBrief: {
      en: 'Cyclea is a focused mobile companion designed around clarity, privacy, and intelligent cycle tracking to provide accessible daily health insights.',
      fr: 'Cyclea est une application compagnon conçue autour de la clarté, de la confidentialité et du suivi intelligent du cycle pour offrir des repères de santé accessibles au quotidien.',
    },
    status: null,
    url: null,
    visual: {
      type: 'photo',
      src: '/src/assets/images/cnc_work_cyclea_1796088246748.jpg',
      alt: {
        en: 'Monochrome studio composition representing Cyclea mobile product architecture',
        fr: 'Composition studio monochrome représentant l’architecture mobile de Cyclea',
      },
    },
  },
  {
    id: 'mbuta',
    name: 'Mbuta',
    categoryKey: 'digital-products',
    category: {
      en: 'Digital Storytelling Platform',
      fr: 'Plateforme narrative numérique',
    },
    description: {
      en: 'Digital platform project dedicated to African tales and contemporary storytelling.',
      fr: 'Projet de plateforme numérique consacrée aux contes et à la narration africaine.',
    },
    extendedBrief: {
      en: 'Mbuta preserves and reimagines African oral heritage and contemporary literature through an editorial digital experience built for readers and creators.',
      fr: 'Mbuta préserve et réinvente le patrimoine oral africain ainsi que la création littéraire contemporaine à travers une expérience éditoriale numérique dédiée.',
    },
    status: null,
    url: null,
    visual: {
      type: 'photo',
      src: '/src/assets/images/cnc_work_mbuta_1796088248289.jpg',
      alt: {
        en: 'Monochrome editorial photograph of geometric African sculpture representing Mbuta',
        fr: 'Photographie éditoriale monochrome d’une sculpture géométrique africaine illustrant Mbuta',
      },
    },
  },
  {
    id: 'cayo-ai',
    name: 'Cayo AI',
    categoryKey: 'ai-automation',
    category: {
      en: 'Intelligent Assistant',
      fr: 'Intelligence artificielle',
    },
    description: {
      en: 'Intelligent assistant project engineered for structured reasoning and everyday utility.',
      fr: "Projet d'assistant intelligent conçu pour l'assistance structurée et la productivité.",
    },
    extendedBrief: {
      en: 'Cayo AI explores domain-adapted conversational intelligence, contextual assistance, and streamlined knowledge workflows tailored for emerging digital ecosystems.',
      fr: 'Cayo AI explore l’intelligence conversationnelle adaptée, l’assistance contextuelle et l’automatisation des connaissances pour les écosystèmes numériques émergents.',
    },
    status: null,
    url: null,
    visual: {
      type: 'photo',
      src: '/src/assets/images/cnc_work_cayo_ai_1796088248902.jpg',
      alt: {
        en: 'Monochrome macro photograph of anodized cooling fins and optical prism for Cayo AI',
        fr: 'Macro-photographie monochrome de lames d’aluminium et prisme optique pour Cayo AI',
      },
    },
  },
  {
    id: 'bks-agent',
    name: 'BKS Agent',
    categoryKey: 'ai-automation',
    category: {
      en: 'Digital Assistant & Automation',
      fr: 'Assistant numérique & automatisation',
    },
    description: {
      en: 'Digital assistant and workflow automation project built for operational reliability.',
      fr: "Projet d'assistant numérique et d'automatisation orienté vers la fiabilité opérationnelle.",
    },
    extendedBrief: {
      en: 'BKS Agent focuses on autonomous task routing, structured business process execution, and frictionless digital orchestration for organizations.',
      fr: 'BKS Agent se concentre sur l’orchestration autonome de tâches, l’exécution structurée de processus métier et la fluidité opérationnelle des organisations.',
    },
    status: null,
    url: null,
    visual: {
      type: 'plate',
      variant: 'bks',
      alt: {
        en: 'Monochrome architectural signal matrix graphic for BKS Agent',
        fr: 'Matrice architecturale monochrome de signaux pour BKS Agent',
      },
    },
  },
  {
    id: 'cayo-ticket',
    name: 'Cayo Ticket',
    categoryKey: 'access-events',
    category: {
      en: 'Digital Ticketing Solution',
      fr: 'Solution de billetterie numérique',
    },
    description: {
      en: 'Digital ticketing solution designed for modern events, distribution, and verification.',
      fr: 'Solution numérique de billetterie conçue pour la gestion et la validation d’événements.',
    },
    extendedBrief: {
      en: 'Cayo Ticket streamlines event ticketing issuance, verification, and attendance coordination with a crisp, dependable digital architecture.',
      fr: 'Cayo Ticket simplifie l’émission, la vérification et la coordination des billets numériques grâce à une architecture fiable et épurée.',
    },
    status: null,
    url: null,
    visual: {
      type: 'plate',
      variant: 'ticket',
      alt: {
        en: 'Monochrome geometric ticketing grid composition for Cayo Ticket',
        fr: 'Composition géométrique monochrome de billetterie pour Cayo Ticket',
      },
    },
  },
  {
    id: 'digital-invitations',
    name: 'Digital Invitations',
    categoryKey: 'access-events',
    category: {
      en: 'Smart Invitations & Access Control',
      fr: 'Invitations intelligentes & contrôle d’accès',
    },
    description: {
      en: 'Smart digital invitations and controlled guest access solution.',
      fr: "Solution d'invitations numériques intelligentes et de contrôle d'accès.",
    },
    extendedBrief: {
      en: 'Digital Invitations combines refined invitation presentation with structured guest verification and streamlined entry management.',
      fr: 'Digital Invitations allie présentation soignée des invitations, vérification structurée des invités et gestion fluide des accès.',
    },
    status: null,
    url: null,
    visual: {
      type: 'plate',
      variant: 'invitations',
      alt: {
        en: 'Monochrome precision access control lattice composition for Digital Invitations',
        fr: 'Composition monochrome de contrôle d’accès pour Digital Invitations',
      },
    },
  },
];
