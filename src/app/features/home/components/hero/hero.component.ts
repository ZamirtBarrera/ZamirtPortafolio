import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/services/language.service';
import { TypewriterComponent } from '../../../../shared/components/typewriter/typewriter.component';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, TypewriterComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  private readonly languageService = inject(LanguageService);

  readonly translations = this.languageService.translationsSignal;
}
