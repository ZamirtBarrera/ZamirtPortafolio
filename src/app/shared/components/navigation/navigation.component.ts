import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  Injector,
  computed,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LanguageService, Translations } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';

type NavKey = keyof Translations['nav'];

interface NavItem {
  labelKey: NavKey;
  fragment?: string;
}

// IDs de las secciones del ScrollSpy, en el orden en que aparecen en la página
// (coinciden con las claves de `nav`).
const SECTION_IDS: readonly NavKey[] = [
  'home',
  'about',
  'education',
  'projects',
  'experience',
  'contact'
];

// Distancia desde el tope de la ventana a la "línea" que decide la sección activa.
// Debe ser mayor que el alto del navbar y que `scroll-padding-top` (5rem = 80px),
// para que una sección a la que se navega por ancla quede activa.
const ACTIVATION_LINE_PX = 120;

@Component({
  selector: 'app-navigation',
  imports: [RouterLink],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavigationComponent {
  private readonly languageService = inject(LanguageService);
  private readonly themeService = inject(ThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  readonly translations = this.languageService.translationsSignal;
  readonly currentLanguage = this.languageService.currentLanguage;

  readonly navItems = signal<NavItem[]>([
    { labelKey: 'home' },
    { labelKey: 'about', fragment: 'about' },
    { labelKey: 'education', fragment: 'education' },
    { labelKey: 'projects', fragment: 'projects' },
    { labelKey: 'experience', fragment: 'experience' },
    { labelKey: 'contact', fragment: 'contact' }
  ]);

  readonly isDark = this.themeService.isDark;
  readonly activeSection = signal<string>('');
  readonly isMenuOpen = signal<boolean>(false);

  readonly currentLangLabel = computed(() =>
    this.currentLanguage() === 'es' ? 'EN' : 'ES'
  );

  // Etiqueta accesible del botón de menú según su estado
  readonly menuLabel = computed(() =>
    this.isMenuOpen() ? this.translations().nav.closeMenu : this.translations().nav.openMenu
  );

  private readonly menuToggleButton = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly navList = viewChild<ElementRef<HTMLUListElement>>('navList');

  constructor() {
    afterNextRender(() => this.initScrollSpy());
  }

  toggleMenu(): void {
    const willOpen = !this.isMenuOpen();
    this.isMenuOpen.set(willOpen);

    // Los enlaces van antes del botón en el DOM: al abrir, el foco pasa al primer enlace.
    if (willOpen) {
      afterNextRender(
        () => this.navList()?.nativeElement.querySelector<HTMLAnchorElement>('a')?.focus(),
        { injector: this.injector }
      );
    }
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.isMenuOpen()) {
      return;
    }
    this.closeMenu();
    this.menuToggleButton()?.nativeElement.focus();
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  getNavLabel(item: NavItem): string {
    return this.translations().nav[item.labelKey];
  }

  /**
   * ScrollSpy por posición: la sección activa es la última cuyo borde superior ya
   * ha pasado por una línea fija bajo el navbar. Al llegar al final de la página
   * se fuerza "contact", porque el footer es demasiado bajo para alcanzar la línea.
   */
  private initScrollSpy(): void {
    const win = this.document.defaultView;
    if (!win) {
      return;
    }

    const updateActive = (): void => {
      const root = this.document.documentElement;
      const atBottom = win.scrollY > 0 && win.innerHeight + win.scrollY >= root.scrollHeight - 2;

      if (atBottom) {
        this.activeSection.set('contact');
        return;
      }

      // Las secciones viven en rutas hijas y pueden no existir aún: se consultan en cada cálculo.
      let current = '';
      for (const id of SECTION_IDS) {
        const element = this.document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= ACTIVATION_LINE_PX) {
          current = id;
        }
      }
      this.activeSection.set(current);
    };

    // Un único cálculo por fotograma, sin importar cuántos eventos de scroll lleguen.
    let frame = 0;
    const scheduleUpdate = (): void => {
      if (frame) {
        return;
      }
      frame = win.requestAnimationFrame(() => {
        frame = 0;
        updateActive();
      });
    };

    win.addEventListener('scroll', scheduleUpdate, { passive: true });
    win.addEventListener('resize', scheduleUpdate, { passive: true });

    // Tras cada navegación el DOM de la ruta cambia: recalcular cuando se haya renderizado.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => afterNextRender(updateActive, { injector: this.injector }));

    updateActive();

    this.destroyRef.onDestroy(() => {
      win.removeEventListener('scroll', scheduleUpdate);
      win.removeEventListener('resize', scheduleUpdate);
      if (frame) {
        win.cancelAnimationFrame(frame);
      }
    });
  }
}
