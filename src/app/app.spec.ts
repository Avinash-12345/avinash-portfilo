import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Portfolio homepage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the introduction and section links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Front-end engineering');
    expect(page.querySelectorAll('.project-card').length).toBeGreaterThan(0);
    for (const id of ['projects', 'about', 'experience', 'contact']) {
      expect(page.querySelector('a[href="#' + id + '"]')).toBeTruthy();
      expect(page.querySelector('#' + id)).toBeTruthy();
    }
  });

  it('opens and closes the navigation menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.menu-toggle')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});
