import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Landing } from './landing';

describe('Landing', () => {
  let component: Landing;
  let fixture: ComponentFixture<Landing>;
  let onIntersection: (entries: { isIntersecting: boolean }[]) => void;
  let onResize: (entries: { target: Element; contentRect: { height: number } }[]) => void;
  const observe = vi.fn();
  const disconnect = vi.fn();
  const measure = vi.fn();
  const stopMeasuring = vi.fn();

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: typeof onResize) {
          onResize = callback;
        }
        observe = measure;
        disconnect = stopMeasuring;
      },
    );
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof onIntersection) {
          onIntersection = callback;
        }
        observe = observe;
        disconnect = disconnect;
      },
    );

    await TestBed.configureTestingModule({
      imports: [Landing],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the scroll range when the demo grows or the viewport changes', () => {
    const root = fixture.nativeElement as HTMLElement;
    const panels = root.querySelectorAll('main > section .panel');
    expect(panels).toHaveLength(4);
    for (const panel of panels) expect(measure).toHaveBeenCalledWith(panel);

    const demo = root.querySelector<HTMLElement>('#demo')!;
    const target = demo.querySelector('.panel')!;
    for (const height of [844, 940.5, 720]) {
      onResize([{ target, contentRect: { height } }]);
      expect(demo.style.getPropertyValue('--panel-height')).toBe(`${height}px`);
    }

    fixture.destroy();
    expect(stopMeasuring).toHaveBeenCalledOnce();
  });

  it('reveals a keyboard control when a later section covers it', () => {
    const root = fixture.nativeElement as HTMLElement;
    const section = root.querySelector<HTMLElement>('#progreso')!;
    const input = section.querySelector('input')!;
    const scroll = vi.spyOn(window, 'scrollBy').mockImplementation(() => {});
    vi.spyOn(input, 'matches').mockReturnValue(true);
    vi.spyOn(input.closest('label')!, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 250, 300, 80),
    );
    const frame = vi.spyOn(section, 'getBoundingClientRect');
    frame.mockReturnValue(new DOMRect(0, -600, 390, 750));
    input.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(scroll).toHaveBeenCalledWith({ top: -600, behavior: 'instant' });

    frame.mockReturnValue(new DOMRect(0, 0, 390, 750));
    input.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(scroll).toHaveBeenCalledOnce();
  });

  it('offers one mobile menu and restores focus to its button on Escape', () => {
    const root = fixture.nativeElement as HTMLElement;
    const buttons = root.querySelectorAll<HTMLButtonElement>('[aria-controls="mobile-navigation"]');
    expect(buttons).toHaveLength(1);
    const button = buttons[0];
    const menu = root.querySelector<HTMLElement>('#mobile-navigation')!;
    expect(menu.inert).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');

    button.click();
    fixture.detectChanges();
    expect(menu.inert).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    menu.querySelector('a')!.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(menu.inert).toBe(true);
    expect(document.activeElement).toBe(button);
  });

  it('closes the mobile menu on navigation, outside interaction, scroll or resize', () => {
    const root = fixture.nativeElement as HTMLElement;
    const button = root.querySelector<HTMLButtonElement>('header.navigation button')!;
    const menu = root.querySelector<HTMLElement>('#mobile-navigation')!;
    const link = menu.querySelector('a')!;
    link.addEventListener('click', (event) => event.preventDefault());
    for (const dismiss of [
      () => button.click(),
      () => link.click(),
      () => root.dispatchEvent(new Event('pointerdown', { bubbles: true })),
      () => root.querySelector<HTMLAnchorElement>('.navigation .header-entry')!.focus(),
      () => window.dispatchEvent(new Event('scroll')),
      () => window.dispatchEvent(new Event('resize')),
    ]) {
      button.click();
      fixture.detectChanges();
      expect(menu.inert).toBe(false);
      dismiss();
      fixture.detectChanges();
      expect(menu.inert).toBe(true);
    }
  });

  it('keeps the footer destinations in sync with the header and skips empty profile links', () => {
    const root = fixture.nativeElement as HTMLElement;
    const destinations = (selector: string) =>
      Array.from(root.querySelectorAll<HTMLAnchorElement>(selector), (link) => link.hash);

    const links = destinations('header.navigation > nav a');
    expect(destinations('#mobile-navigation a')).toEqual(links);
    expect(destinations('footer nav a')).toEqual([
      ...links,
      ...destinations('header.navigation .header-entry'),
    ]);
    const profiles = root.querySelectorAll<HTMLAnchorElement>('footer section a');
    expect(profiles).toHaveLength(3);
    for (const profile of profiles) {
      expect(profile.querySelector('svg[aria-hidden="true"]')).toBeTruthy();
      if (profile.getAttribute('aria-disabled') === 'true') {
        expect(profile.hasAttribute('href')).toBe(false);
        profile.focus();
        expect(document.activeElement).not.toBe(profile);
      } else {
        expect(profile.getAttribute('href')).toBeTruthy();
      }
    }
  });

  it('reverses the reading milestone and progress without accumulating extra days', () => {
    const root = fixture.nativeElement as HTMLElement;
    const progress = root.querySelector('progress')!;
    const reading = Array.from(root.querySelectorAll('#demo label')).find((label) =>
      label.textContent?.includes('Leer 20 páginas'),
    ) as HTMLLabelElement;
    expect(progress.value).toBe(1);
    expect(progress.max).toBe(3);

    for (const done of [true, false, true]) {
      reading.click();
      fixture.detectChanges();
      expect(progress.value).toBe(done ? 2 : 1);
      expect(reading.querySelector('strong')?.textContent).toBe(done ? '31' : '30');
      expect(reading.classList.contains('flowering')).toBe(done);
    }
  });

  it('keeps a personal habit independent of examples with the same name', async () => {
    const root = fixture.nativeElement as HTMLElement;
    const demo = root.querySelector<HTMLElement>('#demo')!;
    const progress = demo.querySelector('progress')!;
    const trigger = root.querySelector<HTMLButtonElement>('#semilla button[aria-haspopup]')!;
    const dialog = root.querySelector('dialog')!;
    const field = dialog.querySelector('input')!;
    const submit = dialog.querySelector<HTMLButtonElement>('button[type="submit"]')!;

    // jsdom no implementa los diálogos nativos ni el desplazamiento.
    dialog.showModal = vi.fn();
    dialog.close = vi.fn();
    demo.scrollIntoView = vi.fn();

    const typeName = (name: string) => {
      field.value = name;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    const save = async () => {
      dialog.querySelector('form')!.dispatchEvent(new Event('submit'));
      await fixture.whenStable();
    };

    trigger.click();
    fixture.detectChanges();
    expect(dialog.showModal).toHaveBeenCalledOnce();
    typeName('   ');
    expect(submit.disabled).toBe(true);
    typeName('  Leer 20 páginas  ');
    expect(submit.disabled).toBe(false);
    await save();

    expect(progress.max).toBe(4);
    expect(progress.value).toBe(1);
    expect(demo.scrollIntoView).toHaveBeenCalledOnce();
    const personal = demo.querySelector('label')!;
    expect(personal.querySelector('strong')?.textContent).toBe('0');
    expect(personal.querySelector('input')).toBe(document.activeElement);
    personal.click();
    fixture.detectChanges();
    expect(progress.value).toBe(2);
    expect(personal.querySelector('strong')?.textContent).toBe('1');
    expect(demo.querySelectorAll('strong')[2].textContent).toBe('30');

    trigger.click();
    fixture.detectChanges();
    expect(field.value).toBe('Leer 20 páginas');
    typeName('Leer antes de dormir');
    await save();
    expect(progress.max).toBe(4);
    expect(personal.textContent).toContain('Leer antes de dormir');
    expect(personal.querySelector('input')?.checked).toBe(true);

    trigger.click();
    dialog.querySelector<HTMLButtonElement>('form button[type="button"]')!.click();
    fixture.detectChanges();
    expect(progress.max).toBe(3);
    expect(progress.value).toBe(1);
    expect(trigger.textContent).toContain('Crear mi primer hábito');
  });

  it('only enables the return link when the hero is out of view', () => {
    const root = fixture.nativeElement as HTMLElement;
    const link = root.querySelector<HTMLAnchorElement>('footer a[href="#inicio"]')!;
    expect(observe).toHaveBeenCalledWith(root.querySelector('#inicio'));
    expect(link.hasAttribute('inert')).toBe(true);
    expect(link.querySelector('svg[aria-hidden="true"]')).toBeTruthy();

    onIntersection([{ isIntersecting: false }]);
    fixture.detectChanges();
    expect(link.hasAttribute('inert')).toBe(false);

    onIntersection([{ isIntersecting: true }]);
    fixture.detectChanges();
    expect(link.hasAttribute('inert')).toBe(true);

    expect(disconnect).not.toHaveBeenCalled();
    fixture.destroy();
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
