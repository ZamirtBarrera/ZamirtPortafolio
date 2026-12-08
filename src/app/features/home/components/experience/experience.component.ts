import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { Experience } from '../../../../core/models/experience.model';
import { TechBadgeComponent } from '../../../../shared/components/tech-badge/tech-badge.component';
import { AnimateOnScrollDirective } from '../../../../shared/directives/animate-on-scroll.directive';

interface TimelineEntry {
  readonly experience: Experience;
  readonly initials: string;
  readonly isCurrent: boolean;
}

/**
 * Iniciales para el monograma:
 * - Varias palabras: primera letra de las dos primeras ("Moisés SETI" -> "MS").
 * - Una palabra en CamelCase: sus dos primeras mayúsculas ("SoftPymes" -> "SP").
 * - Si no hay suficientes mayúsculas: las dos primeras letras.
 */
interface DescriptionPart {
  readonly text: string;
  readonly emphasis: boolean;
}

/** Los textos usan `**negrita**` y saltos de línea; el HTML no interpreta Markdown. */
function descriptionParts(description: string): readonly DescriptionPart[] {
  return description.split('**').map((text, index) => ({
    text,
    emphasis: index % 2 === 1
  }));
}

function getInitials(company: string): string {
  const words = company.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  const capitals = (company.match(/\p{Lu}/gu) ?? []).slice(0, 2).join('');
  return (capitals.length === 2 ? capitals : company.slice(0, 2)).toUpperCase();
}

@Component({
  selector: 'app-experience',
  imports: [TechBadgeComponent, AnimateOnScrollDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  private readonly languageService = inject(LanguageService);

  readonly translations = this.languageService.translationsSignal;

  // La primera experiencia es el trabajo actual
  readonly entries = computed<TimelineEntry[]>(() =>
    this.translations().experience.items.map((experience, index) => ({
      experience,
      initials: getInitials(experience.company),
      isCurrent: index === 0
    }))
  );

  // Acordeón: solo una tarjeta abierta a la vez; empieza abierta la primera (trabajo actual).
  readonly expandedIndex = signal<number | null>(0);

  toggleExpand(index: number): void {
    this.expandedIndex.update((current) => (current === index ? null : index));
  }

  readonly formatDescription = descriptionParts;
}
