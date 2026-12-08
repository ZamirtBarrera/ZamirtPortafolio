import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { TechBadgeComponent } from '../../../../shared/components/tech-badge/tech-badge.component';
import { AnimateOnScrollDirective } from '../../../../shared/directives/animate-on-scroll.directive';
import { ProjectPreviewComponent } from './project-preview/project-preview.component';

@Component({
  selector: 'app-projects',
  imports: [TechBadgeComponent, AnimateOnScrollDirective, ProjectPreviewComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  private readonly languageService = inject(LanguageService);

  readonly projects = computed(() => this.languageService.translationsSignal().projects);
}
