import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';

@Component({
  selector: 'app-footer',
  imports: [AnimateOnScrollDirective],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  private readonly languageService = inject(LanguageService);

  readonly translations = this.languageService.translationsSignal;

  readonly emailUrl = 'mailto:barrerazamirt@gmail.com';
  readonly linkedinUrl = 'https://linkedin.com/in/zamirtbarrera';
  readonly githubUrl = 'https://github.com/ZamirtBarrera';
}
