import { Component, afterNextRender, inject, signal } from '@angular/core';
import { GithubService } from '../services/github.service';

interface Contribution { date: string; count: number; }

@Component({
  selector: 'app-github-activity',
  template: `
    <div class="activity">
      @if (days().length) {
        <p>{{ total() }} contributions in the last year</p>
        <div class="chart-scroll" role="region" aria-label="Daily GitHub contributions" tabindex="0">
          <div class="chart" aria-hidden="true">
            @for (day of days(); track day.date) {
              <span [class]="'level-' + level(day.count)" [title]="day.date + ': ' + day.count + ' contributions'"></span>
            }
          </div>
        </div>
        <p class="legend">Less <i class="level-0"></i><i class="level-1"></i><i class="level-2"></i><i class="level-3"></i><i class="level-4"></i> More</p>
      } @else {
        <p>Explore my public repositories and activity on GitHub.</p>
      }
      @if (profile()) {
        <p>{{ profile()!.public_repos }} public repositories · {{ profile()!.followers }} followers</p>
      }
      <a href="https://github.com/Avinash-12345" target="_blank" rel="noopener noreferrer">Visit GitHub profile ↗ <span class="sr-only">(opens in a new tab)</span></a>
    </div>
  `,
  styles: [`
    .activity { border: 1px solid var(--line); background: var(--surface); border-radius: 16px; padding: 24px; margin-top: 22px; }
    p { color: var(--muted); margin: 0 0 12px; }
    .chart-scroll { overflow-x: auto; padding: 4px 0; }
    .chart-scroll:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
    .chart { display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, 11px); grid-auto-columns: 11px; gap: 3px; width: max-content; }
    .chart span, .legend i { border-radius: 2px; }
    .level-0 { background: var(--line); }
    .level-1 { background: #b3d9b5; }
    .level-2 { background: #75b67e; }
    .level-3 { background: #398654; }
    .level-4 { background: #17613a; }
    .legend { display: flex; align-items: center; gap: 5px; font-size: .75rem; margin-top: 8px; }
    .legend i { width: 11px; height: 11px; }
    a { color: var(--accent); font-weight: 650; }
  `]
})
export class GithubActivityComponent {
  private readonly github = inject(GithubService);
  protected readonly days = signal<Contribution[]>([]);
  protected readonly profile = signal<{ public_repos: number; followers: number } | null>(null);
  protected readonly total = () => this.days().reduce((sum, day) => sum + day.count, 0);

  constructor() {
    afterNextRender(() => {
      this.github.getProfile().subscribe({ next: data => this.profile.set(data), error: () => {} });
      this.github.getContributions().subscribe({
        next: data => {
          if (Array.isArray(data?.contributions)) this.days.set(data.contributions);
        },
        error: () => {}
      });
    });
  }

  protected level(count: number) {
    return count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4;
  }
}
