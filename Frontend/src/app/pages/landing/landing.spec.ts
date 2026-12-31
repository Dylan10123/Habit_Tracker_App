import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Landing } from './landing';

describe('Landing', () => {
  let component: Landing;
  let fixture: ComponentFixture<Landing>;
  let onIntersection: (entries: { isIntersecting: boolean }[]) => void;
  const observe = vi.fn();
  const disconnect = vi.fn();

  beforeEach(async () => {
    vi.clearAllMocks();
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
    vi.unstubAllGlobals();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
