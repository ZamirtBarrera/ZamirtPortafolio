import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked
} from '@angular/core';

type Phase = 'typing' | 'holding' | 'deleting' | 'switching';

const TYPING_MS = 80;
const DELETING_MS = 40;
const HOLD_MS = 1800;
const SWITCH_MS = 350;

/**
 * Escribe, mantiene y borra en bucle una lista de textos.
 * - Accesible: el texto animado es aria-hidden y la lista completa va en un span .sr-only.
 * - Se pausa con mouseenter / focusin y se reanuda con mouseleave / focusout.
 * - Con prefers-reduced-motion muestra el primer texto de forma estática.
 */
@Component({
  selector: 'app-typewriter',
  templateUrl: './typewriter.component.html',
  styleUrl: './typewriter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'setHovered(true)',
    '(mouseleave)': 'setHovered(false)',
    '(focusin)': 'setFocused(true)',
    '(focusout)': 'setFocused(false)'
  }
})
export class TypewriterComponent {
  readonly texts = input.required<readonly string[]>();

  private readonly textIndex = signal(0);
  private readonly charCount = signal(0);
  private readonly reducedMotion = signal(false);

  private phase: Phase = 'typing';
  private timerId?: number;
  private hovered = false;
  private focused = false;

  protected readonly fullText = computed(() => this.texts().join(', '));

  protected readonly displayed = computed(() => {
    const texts = this.texts();
    if (texts.length === 0) {
      return '';
    }
    if (this.reducedMotion()) {
      return texts[0];
    }
    return texts[this.textIndex() % texts.length].slice(0, this.charCount());
  });

  constructor() {
    this.watchReducedMotion();

    // Al cambiar la lista (p. ej. cambio de idioma) se reinicia desde el primer texto.
    effect(() => {
      this.texts();
      untracked(() => this.restart());
    });

    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  protected setHovered(value: boolean): void {
    this.hovered = value;
    this.syncPause();
  }

  protected setFocused(value: boolean): void {
    this.focused = value;
    this.syncPause();
  }

  private syncPause(): void {
    if (this.hovered || this.focused) {
      this.clearTimer();
    } else if (this.timerId === undefined && !this.reducedMotion()) {
      this.schedule(TYPING_MS);
    }
  }

  private watchReducedMotion(): void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion.set(query.matches);

    const onChange = (event: MediaQueryListEvent): void => {
      this.reducedMotion.set(event.matches);
      if (event.matches) {
        this.clearTimer();
      } else {
        this.restart();
      }
    };
    query.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
  }

  private restart(): void {
    this.clearTimer();
    this.textIndex.set(0);
    this.charCount.set(0);
    this.phase = 'typing';
    if (!this.reducedMotion() && !this.hovered && !this.focused) {
      this.schedule(TYPING_MS);
    }
  }

  private schedule(delay: number): void {
    this.clearTimer();
    this.timerId = window.setTimeout(() => {
      this.timerId = undefined;
      this.step();
    }, delay);
  }

  private clearTimer(): void {
    if (this.timerId !== undefined) {
      window.clearTimeout(this.timerId);
      this.timerId = undefined;
    }
  }

  private step(): void {
    const texts = this.texts();
    if (texts.length === 0) {
      return;
    }
    const current = texts[this.textIndex() % texts.length];

    switch (this.phase) {
      case 'typing': {
        const next = this.charCount() + 1;
        this.charCount.set(next);
        if (next >= current.length) {
          this.phase = 'holding';
          this.schedule(HOLD_MS);
        } else {
          this.schedule(TYPING_MS);
        }
        break;
      }
      case 'holding':
        this.phase = 'deleting';
        this.schedule(DELETING_MS);
        break;
      case 'deleting': {
        const next = this.charCount() - 1;
        this.charCount.set(next);
        if (next <= 0) {
          this.phase = 'switching';
          this.schedule(SWITCH_MS);
        } else {
          this.schedule(DELETING_MS);
        }
        break;
      }
      case 'switching':
        this.textIndex.set((this.textIndex() + 1) % texts.length);
        this.phase = 'typing';
        this.schedule(TYPING_MS);
        break;
    }
  }
}
