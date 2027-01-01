import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const copy = {
  en: {
    work: 'Work', about: 'About', experience: 'Experience', contact: 'Contact',
    skip: 'Skip to content', menu: 'Menu', close: 'Close', navigation: 'Main navigation',
    light: 'Switch to light theme', dark: 'Switch to dark theme', language: 'Language',
    headline: 'Front-end engineering with a', touch: 'human touch.',
    intro: 'I’m a Senior Associate building scalable Angular applications, data visualizations, and intuitive digital experiences.',
    explore: 'Explore my work', reach: 'Get in touch', find: 'Find me on', tab: 'opens in a new tab',
    selected: 'Selected work', projects: 'Projects in focus',
    projectNote: 'A selection of products I’ve helped build across analytics, payroll, and workplace tools.',
    project: 'PROJECT', technologies: 'Technologies', aboutTitle: 'A little about me',
    bio: 'I’m a front-end developer based in Hyderabad, India, with experience building enterprise web applications. My work spans Angular architecture, interactive data visualization, and responsive interfaces.',
    bioMore: 'At Cognizant, I work on analytics workflows and signal data visualization. I use Nx, TypeScript, and automated tests to keep applications maintainable as they grow.',
    years: 'Years of experience', featured: 'Featured projects', companies: 'Companies',
    tools: 'Tools & technologies', skills: 'Skills', career: 'Career',
    education: 'Education & certifications', talk: 'Let’s talk.',
    contactNote: 'Have a project or opportunity in mind? Send me an email.', top: 'Back to top'
  },
  fr: {
    work: 'Projets', about: 'À propos', experience: 'Expérience', contact: 'Contact',
    skip: 'Aller au contenu', menu: 'Menu', close: 'Fermer', navigation: 'Navigation principale',
    light: 'Activer le thème clair', dark: 'Activer le thème sombre', language: 'Langue',
    headline: 'Le développement front-end avec', touch: 'une touche humaine.',
    intro: 'Je suis Senior Associate et je crée des applications Angular évolutives, des visualisations de données et des interfaces intuitives.',
    explore: 'Découvrir mes projets', reach: 'Me contacter', find: 'Retrouvez-moi sur', tab: 'ouvre un nouvel onglet',
    selected: 'Sélection de projets', projects: 'Projets à la une',
    projectNote: 'Une sélection de produits auxquels j’ai contribué dans l’analyse de données, la paie et les outils professionnels.',
    project: 'PROJET', technologies: 'Technologies', aboutTitle: 'À propos de moi',
    bio: 'Développeur front-end basé à Hyderabad, en Inde, je crée des applications web d’entreprise. Mon travail couvre l’architecture Angular, la visualisation interactive et les interfaces adaptatives.',
    bioMore: 'Chez Cognizant, je travaille sur les flux analytiques et la visualisation de signaux. J’utilise Nx, TypeScript et des tests automatisés pour faciliter la maintenance.',
    years: 'Années d’expérience', featured: 'Projets présentés', companies: 'Entreprises',
    tools: 'Outils et technologies', skills: 'Compétences', career: 'Parcours',
    education: 'Formation et certifications', talk: 'Parlons-en.',
    contactNote: 'Un projet ou une opportunité en tête ? Envoyez-moi un e-mail.', top: 'Retour en haut'
  },
  de: {
    work: 'Projekte', about: 'Über mich', experience: 'Erfahrung', contact: 'Kontakt',
    skip: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen', navigation: 'Hauptnavigation',
    light: 'Helles Design aktivieren', dark: 'Dunkles Design aktivieren', language: 'Sprache',
    headline: 'Front-End-Entwicklung mit', touch: 'menschlicher Note.',
    intro: 'Als Senior Associate entwickle ich skalierbare Angular-Anwendungen, Datenvisualisierungen und intuitive Benutzeroberflächen.',
    explore: 'Meine Projekte ansehen', reach: 'Kontakt aufnehmen', find: 'Sie finden mich auf', tab: 'öffnet einen neuen Tab',
    selected: 'Projektauswahl', projects: 'Ausgewählte Projekte',
    projectNote: 'Eine Auswahl an Produkten, an denen ich in den Bereichen Analyse, Gehaltsabrechnung und Arbeitsplatzlösungen mitgewirkt habe.',
    project: 'PROJEKT', technologies: 'Technologien', aboutTitle: 'Ein wenig über mich',
    bio: 'Ich bin Front-End-Entwickler in Hyderabad, Indien, und entwickle Webanwendungen für Unternehmen. Meine Arbeit umfasst Angular-Architektur, interaktive Datenvisualisierung und responsive Oberflächen.',
    bioMore: 'Bei Cognizant arbeite ich an Analyseabläufen und der Visualisierung von Signaldaten. Mit Nx, TypeScript und automatisierten Tests halte ich Anwendungen wartbar.',
    years: 'Jahre Erfahrung', featured: 'Gezeigte Projekte', companies: 'Unternehmen',
    tools: 'Werkzeuge und Technologien', skills: 'Fähigkeiten', career: 'Beruflicher Werdegang',
    education: 'Ausbildung und Zertifikate', talk: 'Kontakt aufnehmen',
    contactNote: 'Sie haben ein Projekt oder eine Gelegenheit im Sinn? Schreiben Sie mir eine E-Mail.', top: 'Nach oben'
  }
};
export type Locale = keyof typeof copy;

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly language = signal<Locale>('en');
  readonly text = () => copy[this.language()];

  constructor() {
    if (this.browser) {
      try {
        const saved = localStorage.getItem('portfolio-language');
        if (saved === 'en' || saved === 'fr' || saved === 'de') this.apply(saved);
      } catch { /* Storage may be unavailable. */ }
    }
  }

  change(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'en' || value === 'fr' || value === 'de') this.apply(value);
  }

  private apply(value: Locale) {
    this.language.set(value);
    if (this.browser) {
      document.documentElement.lang = value;
      try { localStorage.setItem('portfolio-language', value); } catch { /* Storage may be unavailable. */ }
    }
  }
}
