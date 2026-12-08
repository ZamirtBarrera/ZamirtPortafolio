import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<Theme>(this.getInitialTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  // Refleja el tema activo en <html data-theme="..."> (ver variables en styles.scss)
  private readonly syncThemeAttribute = effect(() => {
    this.document.documentElement.setAttribute('data-theme', this.theme());
  });

  toggleTheme(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.theme.set(theme);
    // Solo se persiste una elección explícita; si no hay ninguna se sigue al sistema.
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Almacenamiento no disponible (modo privado, etc.): el tema sigue funcionando.
    }
  }

  private getInitialTheme(): Theme {
    const win = this.document.defaultView;

    try {
      const stored = win?.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignorado: se usa la preferencia del sistema.
    }

    if (win && typeof win.matchMedia === 'function') {
      return win.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
}
