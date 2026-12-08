import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectPreviewVariant } from '../../../../../core/models/project.model';

/**
 * Mockup de "ventana de app" dibujado solo con HTML y CSS.
 * Sustituye a las capturas reales hasta que existan.
 */
@Component({
  selector: 'app-project-preview',
  templateUrl: './project-preview.component.html',
  styleUrl: './project-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectPreviewComponent {
  readonly variant = input.required<ProjectPreviewVariant>();

  /** Descripción accesible de la vista previa (el contenido interno es solo decorativo). */
  readonly label = input<string>('');

  /** Alturas relativas (%) de las barras del gráfico del dashboard. */
  protected readonly bars: readonly number[] = [38, 56, 44, 72, 60, 88, 68];

  /** Filas de las tarjetas de estadísticas del dashboard. */
  protected readonly stats: readonly number[] = [1, 2, 3];
}
