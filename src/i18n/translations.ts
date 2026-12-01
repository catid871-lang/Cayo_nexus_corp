import type { Language } from '../config/brand';
import type { ProjectCategoryKey, ProjectStatus } from '../config/projects';

export interface DomainItem {
  number: string;
  key: 'digital' | 'ai' | 'business' | 'automation' | 'engineering' | 'experiences';
  title: string;
  description: string;
}

export interface TranslationSchema {
  nav: {
    home: string;
    about: string;
    projects: string;
    expertise: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  projects: {
    kicker: string;
    title: string;
    filters: Record<ProjectCategoryKey, string>;
    inspectLabel: string;
    discoverLabel: string;
    statusLabels: Record<ProjectStatus, string>;
    modalCloseLabel: string;
    modalCategoryLabel: string;
    modalStatusLabel: string;
    modalUnconfirmedStatus: string;
    modalNoUrlNotice: string;
    modalInquireCta: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: [string, string];
    cta: string;
    imageAlt: string;
  };
  expertise: {
    kicker: string;
    title: string;
    subtitle: string;
    items: DomainItem[];
  };
  philosophy: {
    kicker: string;
    title: string;
    principles: string[];
  };
  vision: {
    kicker: string;
    title: string;
    description: string;
    perspectivesLabel: string;
    perspectives: string[];
    imageAlt: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    whatsappCta: string;
    whatsappHelper: string;
    socialLabel: string;
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyOptional: string;
      companyPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      errors: {
        fullNameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageRequired: string;
        messageTooShort: string;
      };
      handoffNoticeTitle: string;
      handoffNoticeBody: string;
      handoffWhatsAppAction: string;
      handoffResetAction: string;
    };
  };
  footer: {
    groupTagline: string;
    description: string;
    followTitle: string;
    socialPendingHint: string;
    navigationTitle: string;
    contactTitle: string;
    logoSlotNotice: string;
    copyright: (year: number) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      expertise: 'Expertise',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language selector',
    },
    hero: {
      kicker: 'Cayo Nexus Corp',
      title: 'We build ideas into reality.',
      description:
        'Cayo Nexus Corp is an African technology and entrepreneurship group creating digital products, intelligent systems and innovative solutions for a changing world.',
      primaryCta: 'Explore Our Work',
      secondaryCta: 'About CNC',
      imageAlt:
        'Monochrome documentary photograph of an engineer calibrating precision optical hardware inside a studio',
    },
    projects: {
      kicker: 'Selected Work',
      title: 'Selected Work',
      filters: {
        all: 'All',
        'digital-products': 'Digital Products',
        'ai-automation': 'AI & Automation',
        'access-events': 'Access & Ticketing',
      },
      inspectLabel: 'View brief',
      discoverLabel: 'Visit project',
      statusLabels: {
        Available: 'Available',
        'In Development': 'In Development',
        Experimental: 'Experimental',
        'Coming Soon': 'Coming Soon',
      },
      modalCloseLabel: 'Close project brief',
      modalCategoryLabel: 'Category',
      modalStatusLabel: 'Status',
      modalUnconfirmedStatus: 'Status not yet published',
      modalNoUrlNotice: 'Public link will be published once confirmed.',
      modalInquireCta: 'Inquire about this project',
    },
    about: {
      kicker: 'About Us',
      title: 'Beyond Technology.',
      paragraphs: [
        'Cayo Nexus Corp is an African technology and entrepreneurship group driven by a clear ambition: to design, develop and deploy solutions that create meaningful impact.',
        'We believe Africa should not only consume technology, but also imagine, engineer and build the innovations of tomorrow.',
      ],
      cta: 'Discover Our Vision',
      imageAlt:
        'Black and white photograph of engineers collaborating over architectural schematics and hardware prototypes',
    },
    expertise: {
      kicker: 'What We Do',
      title: 'Core Domains',
      subtitle:
        'Multidisciplinary engineering and product capabilities spanning software platforms, applied intelligence, and long-term technical research.',
      items: [
        {
          number: '01',
          key: 'digital',
          title: 'Digital Technology',
          description: 'Software, platforms and applications.',
        },
        {
          number: '02',
          key: 'ai',
          title: 'Artificial Intelligence',
          description: 'Intelligent assistants and AI systems.',
        },
        {
          number: '03',
          key: 'business',
          title: 'Business Solutions',
          description: 'Digital solutions tailored for enterprises.',
        },
        {
          number: '04',
          key: 'automation',
          title: 'Automation & Systems',
          description: 'Workflow automation and intelligent systems.',
        },
        {
          number: '05',
          key: 'engineering',
          title: 'Engineering & Robotics',
          description: 'Applied engineering, robotics and drones research.',
        },
        {
          number: '06',
          key: 'experiences',
          title: 'Digital Experiences',
          description: 'Interactive platforms and refined digital experiences.',
        },
      ],
    },
    philosophy: {
      kicker: 'Our Philosophy',
      title: "We don't follow the future. We build it.",
      principles: [
        'Purpose-driven Innovation.',
        'African Excellence.',
        'Execution over Promises.',
        'Long-term Thinking.',
        'Continuous Improvement.',
      ],
    },
    vision: {
      kicker: 'Our Vision',
      title: 'Building Tomorrow.',
      description:
        "Our ambition is to contribute to Africa's technological and entrepreneurial development by building useful, accessible and forward-looking solutions.",
      perspectivesLabel: 'Strategic Perspectives',
      perspectives: [
        'Artificial Intelligence.',
        'Robotics.',
        'Drones.',
        'Automation.',
        'Intelligent Infrastructure.',
      ],
      imageAlt:
        'Monochrome wide-angle architectural photograph of a minimalist concrete and glass technology campus',
    },
    contact: {
      kicker: 'Contact',
      title: "Have an idea? Let's build something meaningful.",
      subtitle:
        'Reach out to discuss partnerships, digital product engineering, or strategic initiatives with Cayo Nexus Corp.',
      phoneLabel: 'Direct Line',
      whatsappCta: 'Message on WhatsApp',
      whatsappHelper: 'Instant direct conversation via WhatsApp.',
      socialLabel: 'FOLLOW CAYO NEXUS CORP',
      form: {
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@company.com',
        companyLabel: 'Company',
        companyOptional: '(Optional)',
        companyPlaceholder: 'Organization or venture',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project or partnership inquiry',
        messageLabel: 'Message',
        messagePlaceholder: 'Share context, objectives, and timeline...',
        submitLabel: 'Send Inquiry',
        errors: {
          fullNameRequired: 'Please enter your full name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Please enter a subject.',
          messageRequired: 'Please enter a message.',
          messageTooShort: 'Please provide at least 15 characters.',
        },
        handoffNoticeTitle: 'External Email Service Required',
        handoffNoticeBody:
          'Your inquiry has been validated, but no automated email transport service is connected to this site yet. To deliver your message directly right now, continue via WhatsApp or connect an email endpoint in the backend.',
        handoffWhatsAppAction: 'Send This Message on WhatsApp',
        handoffResetAction: 'Edit Inquiry',
      },
    },
    footer: {
      groupTagline: 'African Technology & Entrepreneurship Group.',
      description:
        'Building digital products, intelligent systems and forward-looking solutions.',
      followTitle: 'FOLLOW CAYO NEXUS CORP',
      socialPendingHint: 'Official URL pending configuration',
      navigationTitle: 'Navigation',
      contactTitle: 'Coordinates',
      logoSlotNotice: 'Official CNC mark slot',
      copyright: (year: number) => `© ${year} Cayo Nexus Corp. All rights reserved.`,
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      expertise: 'Expertise',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageLabel: 'Sélecteur de langue',
    },
    hero: {
      kicker: 'Cayo Nexus Corp',
      title: 'Nous transformons les idées en réalité.',
      description:
        "Cayo Nexus Corp est un groupe africain de technologie et d'entrepreneuriat qui conçoit des produits numériques, des systèmes intelligents et des solutions innovantes pour un monde en évolution.",
      primaryCta: 'Découvrir nos projets',
      secondaryCta: 'À propos de CNC',
      imageAlt:
        "Photographie documentaire monochrome d'une ingénieure ajustant un capteur optique de précision en studio",
    },
    projects: {
      kicker: 'Nos Réalisations',
      title: 'Nos Réalisations',
      filters: {
        all: 'Tout',
        'digital-products': 'Produits numériques',
        'ai-automation': 'IA & Automatisation',
        'access-events': 'Accès & Billetterie',
      },
      inspectLabel: 'Voir la fiche',
      discoverLabel: 'Découvrir',
      statusLabels: {
        Available: 'Disponible',
        'In Development': 'En développement',
        Experimental: 'Expérimental',
        'Coming Soon': 'Bientôt disponible',
      },
      modalCloseLabel: 'Fermer la fiche projet',
      modalCategoryLabel: 'Catégorie',
      modalStatusLabel: 'Statut',
      modalUnconfirmedStatus: 'Statut non encore confirmé',
      modalNoUrlNotice: 'Le lien public sera affiché dès confirmation.',
      modalInquireCta: 'Échanger sur ce projet',
    },
    about: {
      kicker: 'À Propos',
      title: 'Au-delà de la technologie.',
      paragraphs: [
        "Cayo Nexus Corp est un groupe africain de technologie et d'entrepreneuriat animé par une ambition claire : concevoir, développer et déployer des solutions qui créent un impact réel.",
        "Nous croyons que l'Afrique ne doit pas seulement consommer la technologie, mais aussi imaginer, concevoir et construire les innovations de demain.",
      ],
      cta: 'Découvrir notre vision',
      imageAlt:
        "Photographie en noir et blanc d'ingénieurs collaborant autour de plans techniques et de prototypes matériels",
    },
    expertise: {
      kicker: 'Nos Domaines',
      title: 'Champs d’Expertise',
      subtitle:
        "Capacités d'ingénierie logicielle, d'intelligence appliquée et de recherche technologique orientées vers des solutions concrètes.",
      items: [
        {
          number: '01',
          key: 'digital',
          title: 'Technologie Numérique',
          description: 'Logiciels, plateformes et applications.',
        },
        {
          number: '02',
          key: 'ai',
          title: 'Intelligence Artificielle',
          description: 'Assistants intelligents et systèmes IA.',
        },
        {
          number: '03',
          key: 'business',
          title: 'Solutions Entreprises',
          description: 'Solutions numériques pour les entreprises.',
        },
        {
          number: '04',
          key: 'automation',
          title: 'Automatisation & Systèmes',
          description: 'Automatisation et systèmes intelligents.',
        },
        {
          number: '05',
          key: 'engineering',
          title: 'Ingénierie & Robotique',
          description: 'Ingénierie, robotique et drones (recherche & développement).',
        },
        {
          number: '06',
          key: 'experiences',
          title: 'Expériences Numériques',
          description: 'Expériences numériques et solutions interactives.',
        },
      ],
    },
    philosophy: {
      kicker: 'Notre Philosophie',
      title: "Nous ne suivons pas l'avenir. Nous le construisons.",
      principles: [
        'Innovation orientée vers l’impact.',
        'Excellence africaine.',
        'L’exécution avant les promesses.',
        'Vision à long terme.',
        'Amélioration continue.',
      ],
    },
    vision: {
      kicker: 'Notre Vision',
      title: 'Construire demain.',
      description:
        "Notre ambition est de contribuer au développement technologique et entrepreneurial de l'Afrique en construisant des solutions utiles, accessibles et tournées vers l'avenir.",
      perspectivesLabel: 'Perspectives Stratégiques',
      perspectives: [
        'Intelligence Artificielle.',
        'Robotique.',
        'Drones.',
        'Automatisation.',
        'Infrastructure Intelligente.',
      ],
      imageAlt:
        "Photographie architecturale grand-angle monochrome d'un campus technologique minimaliste en béton et verre",
    },
    contact: {
      kicker: 'Contact',
      title: 'Vous avez une idée ? Construisons quelque chose d’utile.',
      subtitle:
        'Contactez Cayo Nexus Corp pour discuter de partenariats, de conception de produits numériques ou d’initiatives stratégiques.',
      phoneLabel: 'Ligne Directe',
      whatsappCta: 'Écrire sur WhatsApp',
      whatsappHelper: 'Échange direct via WhatsApp.',
      socialLabel: 'FOLLOW CAYO NEXUS CORP',
      form: {
        fullNameLabel: 'Nom complet',
        fullNamePlaceholder: 'Votre nom complet',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@entreprise.com',
        companyLabel: 'Entreprise',
        companyOptional: '(Facultatif)',
        companyPlaceholder: 'Organisation ou projet',
        subjectLabel: 'Sujet',
        subjectPlaceholder: 'Demande de projet ou partenariat',
        messageLabel: 'Message',
        messagePlaceholder: 'Précisez le contexte, vos objectifs et vos délais...',
        submitLabel: 'Envoyer',
        errors: {
          fullNameRequired: 'Veuillez saisir votre nom complet.',
          emailRequired: 'Veuillez saisir votre adresse e-mail.',
          emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
          subjectRequired: 'Veuillez préciser le sujet.',
          messageRequired: 'Veuillez saisir votre message.',
          messageTooShort: 'Veuillez détailler votre message (15 caractères minimum).',
        },
        handoffNoticeTitle: 'Service d’envoi e-mail à connecter',
        handoffNoticeBody:
          "Votre formulaire est valide, mais aucun service d'envoi e-mail automatisé n'est encore connecté. Vous pouvez transmettre ce message immédiatement via WhatsApp ou connecter un service e-mail côté serveur.",
        handoffWhatsAppAction: 'Envoyer ce message via WhatsApp',
        handoffResetAction: 'Modifier le message',
      },
    },
    footer: {
      groupTagline: 'African Technology & Entrepreneurship Group.',
      description:
        "Groupe africain de technologie et d'entrepreneuriat concevant des produits numériques, des systèmes intelligents et des solutions tournées vers l'avenir.",
      followTitle: 'FOLLOW CAYO NEXUS CORP',
      socialPendingHint: 'Lien officiel à configurer',
      navigationTitle: 'Navigation',
      contactTitle: 'Coordonnées',
      logoSlotNotice: 'Emplacement logo officiel CNC',
      copyright: (year: number) => `© ${year} Cayo Nexus Corp. All rights reserved.`,
    },
  },
};
