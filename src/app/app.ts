import { Component, computed, inject, signal } from '@angular/core';
import { GithubActivityComponent } from './components/github-activity.component';
import { ResumeService } from './services/resume.service';
import { LocaleService } from './services/locale.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [GithubActivityComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly resume = inject(ResumeService);
  protected readonly theme = inject(ThemeService);
  protected readonly locale = inject(LocaleService);
  protected readonly menuOpen = signal(false);
  protected readonly sections = computed(() => {
    const labels = this.locale.text();
    return [
      { id: 'projects', label: labels.work },
      { id: 'about', label: labels.about },
      { id: 'experience', label: labels.experience },
      { id: 'contact', label: labels.contact }
    ];
  });
  protected closeMenu() { this.menuOpen.set(false); }
}
