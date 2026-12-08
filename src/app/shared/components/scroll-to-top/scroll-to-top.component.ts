import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

// Distancia de scroll (px) a partir de la cual aparece el botón.
const SHOW_AFTER_PX = 300;

@Component({
  selector: 'app-scroll-to-top',
  templateUrl: './scroll-to-top.component.html',
  styleUrl: './scroll-to-top.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollToTopComponent {
  private readonly document = inject(DOCUMENT);
  private readonly languageService = inject(LanguageService);

  readonly translations = this.languageService.translationsSignal;
  readonly isVisible = signal(false);

  constructor() {
    // Si la página se recarga ya desplazada (restauración del scroll), el estado inicial es correcto.
    afterNextRender(() => this.updateVisibility());
  }

  // El evento scroll se dispara muchas veces por segundo, pero actualizar el signal con
  // el mismo valor no provoca ningún cambio: solo se renderiza al cruzar los 300px.
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateVisibility();
  }

  scrollToTop(): void {
    const win = this.document.defaultView;
    if (!win) {
      return;
    }
    const prefersReducedMotion = win.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    win.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  private updateVisibility(): void {
    const scrollY = this.document.defaultView?.scrollY ?? 0;
    this.isVisible.set(scrollY > SHOW_AFTER_PX);
  }
}
