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
