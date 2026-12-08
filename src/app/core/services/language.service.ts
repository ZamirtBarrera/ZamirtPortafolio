import { DOCUMENT } from '@angular/common';
import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Education } from '../models/education.model';
import { Experience } from '../models/experience.model';
import { Project } from '../models/project.model';

export type Language = 'es' | 'en';

export interface TranslationSchema {
  hero: {
    title: string;
    subtitle: string;
    roles: string[];
    downloadCV: string;
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  education: {
    title: string;
    items: Education[];
  };
  projects: {
    title: string;
    repoLabel: string;
    demoLabel: string;
    items: Project[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    copyright: string;
  };
  nav: {
    home: string;
    about: string;
    education: string;
    experience: string;
    projects: string;
    contact: string;
    themeToDark: string;
    themeToLight: string;
    mainNav: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    scrollToTop: string;
  };
  common: {
    downloadCV: string;
  };
}

export type Translations = TranslationSchema;

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly translations: Record<Language, TranslationSchema> = {
    es: {
      hero: {
        title: 'Zamirt Barrera',
        subtitle: 'Ingeniero de Sistemas',
        roles: ['Desarrollador Fullstack', 'Especialista Angular', 'Experto Node.js'],
        downloadCV: 'Descargar CV'
      },
      about: {
        title: 'Sobre mí',
        paragraphs: [
          'Soy Ingeniero de Sistemas y Desarrollador Fullstack con especial enfoque en el ecosistema Angular. Me apasiona construir software limpio, escalable y usable, transformando sistemas legacy en arquitecturas modernas.',
          'Más allá del código, soy un entusiasta de la Inteligencia Artificial. En mi tiempo libre, entreno modelos locales con Ollama y DeepSeek, y exploro automatizaciones (como bots de trading con Python y Alpaca). Aplico este conocimiento para diseñar flujos de trabajo optimizados con IA que aceleran la refactorización y garantizan la mantenibilidad del software.'
        ]
      },
      education: {
        title: 'Educación y Formación',
        items: [
          { kind: 'degree', title: 'Ingeniería de Sistemas', detail: 'UNAC (2019 - 2025)' },
          {
            kind: 'diploma',
            title: 'Diplomados',
            detail: 'Gerencia de Proyectos, PHP, Analítica Web (2022)'
          }
        ]
      },
      projects: {
        title: 'Proyectos',
        repoLabel: 'Ver código',
        demoLabel: 'Ver demo',
        items: [
          {
            title: 'AdventureWorks Dashboards',
            description:
              'Proyecto universitario enfocado en la visualización interactiva de datos empresariales mediante dashboards dinámicos y análisis de métricas.',
            techStack: ['Power BI', 'SQL'],
            previewVariant: 'dashboard',
            imageAlt: 'Vista previa de los dashboards de AdventureWorks'
          },
          {
            title: 'API de Vuelos & Web-Music',
            description:
              'Desarrollo de APIs y aplicaciones web para gestión de datos, explorando integraciones backend y consumo de servicios.',
            techStack: ['Python', 'Angular', 'Node.js'],
            previewVariant: 'chat',
            imageAlt: 'Vista previa de los proyectos personales API de Vuelos y Web-Music'
          }
        ]
      },
      experience: {
        title: 'Experiencia',
        items: [
          {
            company: 'SoftPymes',
            position: 'Desarrollador Frontend',
            dates: '2025 - Presente',
            description:
              'Formo parte del equipo de evolución tecnológica del ERP, liderando la migración de AngularJS a Angular 20 con arquitectura moderna:\n\n• **Migración y Arquitectura:** Transformo más de 50 vistas críticas (~129 componentes y 170K líneas), manteniendo paridad 1:1 con la API existente mediante patrones como Facades, PayloadBuilders y validadores puros.\n• **Optimización y Debugging:** Resuelvo bugs críticos de rendimiento (detección de cambios NG0103), CORS y manejo de fechas UTC, mejorando la estabilidad del sistema en los módulos de Estructuración y Tesorería.\n• **Estandarización con IA:** Diseñé e implemento un sistema de \'Skills\' personalizadas para Cursor IA, estandarizando la refactorización del equipo y reduciendo errores de integración.',
            techStack: ['Angular 20', 'TypeScript', 'Signals', 'RxJS', 'SCSS / Bootstrap 5', 'REST API', 'Cursor IA'],
            metrics: [
              { value: '50', label: 'Vistas Migradas' },
              { value: '129', label: 'Componentes' },
              { value: '236', label: 'Commits' }
            ]
          },
          {
            company: 'Moisés SETI',
            position: 'Pasantía',
            dates: 'Dic 2024 - Jun 2025',
            description:
              'Desarrollo de aplicaciones web y móviles. Diseño y adaptación de componentes reutilizables para mejorar la consistencia y mantenibilidad del código.',
            techStack: ['Angular', 'Node.js', 'MySQL', 'TypeScript', 'Ionic', 'JWT']
          },
          {
            company: 'LeadPoint',
            position: 'Desarrollador Web Fullstack',
            dates: 'Jun 2024 - Dic 2024',
            description:
              'Desarrollo fullstack con Angular y Node.js. Gestión de autenticación JWT y diseño de componentes reutilizables para aplicaciones escalables.',
            techStack: ['Angular', 'Node.js', 'PostgreSQL', 'TypeScript', 'Express', 'JWT']
          },
          {
            company: 'Mi Ángel',
            position: 'Desarrollador Web Fullstack',
            dates: 'Dic 2023 - May 2024',
            description:
              'Desarrollo de soluciones web empresariales. Implementación de arquitecturas escalables y gestión de autenticación JWT.',
            techStack: ['Angular', 'Node.js', 'MySQL', 'TypeScript', 'REST API', 'JWT']
          }
        ]
      },
      contact: {
        title: 'Contacto',
        subtitle: '¿Tienes un proyecto en mente? Hablemos.',
        emailLabel: 'Email',
        linkedinLabel: 'LinkedIn',
        githubLabel: 'GitHub',
        copyright: '© 2026 Zamirt Barrera. Todos los derechos reservados.'
      },
      nav: {
        home: 'Inicio',
        about: 'Sobre mí',
        education: 'Educación',
        experience: 'Experiencia',
        projects: 'Proyectos',
        contact: 'Contacto',
        themeToDark: 'Activar modo oscuro',
        themeToLight: 'Activar modo claro',
        mainNav: 'Navegación principal',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        switchLanguage: 'Cambiar idioma a inglés',
        scrollToTop: 'Volver arriba'
      },
      common: {
        downloadCV: 'Descargar CV'
      }
    },
    en: {
      hero: {
        title: 'Zamirt Barrera',
        subtitle: 'Systems Engineer',
        roles: ['Fullstack Developer', 'Angular Specialist', 'Node.js Expert'],
        downloadCV: 'Download Resume'
      },
      about: {
        title: 'About me',
        paragraphs: [
          'I am a Systems Engineer and Fullstack Developer with a strong focus on the Angular ecosystem. I am passionate about building clean, scalable, and usable software, transforming legacy systems into modern architectures.',
          'Beyond code, I am an AI enthusiast. In my free time, I train local models with Ollama and DeepSeek, and explore automations (like trading bots with Python and Alpaca). I apply this knowledge to design optimized AI workflows that accelerate refactoring and ensure software maintainability.'
        ]
      },
      education: {
        title: 'Education & Training',
        items: [
          { kind: 'degree', title: 'Systems Engineering', detail: 'UNAC (2019 - 2025)' },
          {
            kind: 'diploma',
            title: 'Diplomas',
            detail: 'Project Management, PHP, Web Analytics (2022)'
          }
        ]
      },
      projects: {
        title: 'Projects',
        repoLabel: 'View code',
        demoLabel: 'View demo',
        items: [
          {
            title: 'AdventureWorks Dashboards',
            description:
              'University project focused on interactive visualization of business data through dynamic dashboards and metrics analysis.',
            techStack: ['Power BI', 'SQL'],
            previewVariant: 'dashboard',
            imageAlt: 'Preview of the AdventureWorks dashboards'
          },
          {
            title: 'Flights API & Web-Music',
            description:
              'Development of APIs and web applications for data management, exploring backend integrations and service consumption.',
            techStack: ['Python', 'Angular', 'Node.js'],
            previewVariant: 'chat',
            imageAlt: 'Preview of the personal projects Flights API and Web-Music'
          }
        ]
      },
      experience: {
        title: 'Experience',
        items: [
          {
            company: 'SoftPymes',
            position: 'Frontend Developer',
            dates: '2025 - Present',
            description:
              'I am part of the ERP technology evolution team, leading the migration from AngularJS to Angular 20 with a modern architecture:\n\n• **Migration & Architecture:** I transform over 50 critical views (~129 components and 170K lines), maintaining 1:1 parity with the existing API through patterns like Facades, PayloadBuilders, and pure validators.\n• **Optimization & Debugging:** I resolve critical performance bugs (NG0103 change detection), CORS, and UTC date handling, improving system stability across Structuring and Treasury modules.\n• **AI Standardization:** I designed and implemented a custom \'Skills\' system for Cursor AI, standardizing team refactoring and reducing integration errors.',
            techStack: ['Angular 20', 'TypeScript', 'Signals', 'RxJS', 'SCSS / Bootstrap 5', 'REST API', 'Cursor AI'],
            metrics: [
              { value: '50', label: 'Views Migrated' },
              { value: '129', label: 'Components' },
              { value: '236', label: 'Commits' }
            ]
          },
          {
            company: 'Moisés SETI',
            position: 'Internship',
            dates: 'Dec 2024 - Jun 2025',
            description:
              'Development of web and mobile applications. Design and adaptation of reusable components to improve code consistency and maintainability.',
            techStack: ['Angular', 'Node.js', 'MySQL', 'TypeScript', 'Ionic', 'JWT']
          },
          {
            company: 'LeadPoint',
            position: 'Fullstack Web Developer',
            dates: 'Jun 2024 - Dec 2024',
            description:
              'Fullstack development with Angular and Node.js. JWT authentication management and design of reusable components for scalable applications.',
            techStack: ['Angular', 'Node.js', 'PostgreSQL', 'TypeScript', 'Express', 'JWT']
          },
          {
            company: 'Mi Ángel',
            position: 'Fullstack Web Developer',
            dates: 'Dec 2023 - May 2024',
            description:
              'Development of enterprise web solutions. Implementation of scalable architectures and JWT authentication management.',
            techStack: ['Angular', 'Node.js', 'MySQL', 'TypeScript', 'REST API', 'JWT']
          }
        ]
      },
      contact: {
        title: 'Contact',
        subtitle: "Have a project in mind? Let's talk.",
        emailLabel: 'Email',
        linkedinLabel: 'LinkedIn',
        githubLabel: 'GitHub',
        copyright: '© 2026 Zamirt Barrera. All rights reserved.'
      },
      nav: {
        home: 'Home',
        about: 'About',
        education: 'Education',
        experience: 'Experience',
        projects: 'Projects',
        contact: 'Contact',
        themeToDark: 'Switch to dark mode',
        themeToLight: 'Switch to light mode',
        mainNav: 'Main navigation',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        switchLanguage: 'Switch language to Spanish',
        scrollToTop: 'Back to top'
      },
      common: {
        downloadCV: 'Download Resume'
      }
    }
  };

  readonly currentLanguage = signal<Language>('es');
  readonly translationsSignal = computed(() => this.translations[this.currentLanguage()]);

  private readonly document = inject(DOCUMENT);

  // Mantiene sincronizado el atributo lang de <html> con el idioma activo
  private readonly syncHtmlLang = effect(() => {
    this.document.documentElement.lang = this.currentLanguage();
  });

  toggleLanguage(): void {
    const newLang = this.currentLanguage() === 'es' ? 'en' : 'es';
    this.currentLanguage.set(newLang);
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
  }

  getTranslation(): TranslationSchema {
    return this.translationsSignal();
  }
}
