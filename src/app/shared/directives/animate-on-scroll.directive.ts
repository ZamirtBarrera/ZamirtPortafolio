import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/**
 * Añade la clase `visible` (y por tanto dispara la animación `fadeInUp` definida
 * en `styles.scss`) la primera vez que el elemento entra en el viewport.
 */
@Directive({
  selector: '[appAnimateOnScroll]',
  host: {
    class: 'animate-on-scroll',
    '[class.visible]': 'visible()'
  }
})
export class AnimateOnScrollDirective {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly visible = signal(false);

  constructor() {
    afterNextRender(() => {
      // Sin soporte de IntersectionObserver (p. ej. jsdom) mostramos el contenido directamente.
      if (typeof IntersectionObserver === 'undefined') {
        this.visible.set(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.visible.set(true);
            observer.disconnect();
          }
        },
        // Se dispara un poco antes de que el elemento entre del todo en pantalla,
        // para que con scroll rápido ya esté visible cuando el usuario llega a él.
        { threshold: 0, rootMargin: '0px 0px 10% 0px' }
      );

      observer.observe(this.element.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
