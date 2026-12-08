import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tech-badge',
  template: `<span class="tech-badge" [attr.title]="tech()">{{ tech() }}</span>`,
  styleUrl: './tech-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechBadgeComponent {
  readonly tech = input.required<string>();
}
