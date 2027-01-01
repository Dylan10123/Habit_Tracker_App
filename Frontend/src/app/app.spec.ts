import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the landing title, demo links and first habit action at /', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('tus hábitos');

    const demoLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('a[href="#demo"]'),
    ).filter((link) => !link.closest('[inert]'));
    expect(demoLinks).toHaveLength(3);
    expect(demoLinks[0].textContent).toContain('Entrar');
    expect(demoLinks[1].textContent).toContain('Iniciar la experiencia');
    expect(demoLinks[2]).toBe(compiled.querySelector('footer nav a[href="#demo"]'));
    expect(demoLinks[2].textContent).toContain('Entrar');
    expect(
      compiled.querySelector('#semilla button[aria-haspopup="dialog"]')?.textContent,
    ).toContain('Crear mi primer hábito');
    const backToTop = compiled.querySelector('footer a[href="#inicio"]');
    expect(backToTop?.textContent).toContain('Volver arriba');
    expect(backToTop?.hasAttribute('inert')).toBe(true);
  });
});
