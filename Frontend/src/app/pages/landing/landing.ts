import {
  afterNextRender,
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { LucideArrowRight } from '@lucide/angular';
import { HabitCard } from '../../shared/components/habit-card/habit-card';
import { DemoHabitDialog } from './demo-habit-dialog/demo-habit-dialog';
import { LandingFooter } from './footer/landing-footer';
import { LandingHeader } from './header/landing-header';

@Component({
  selector: 'app-landing',
  imports: [LandingHeader, LandingFooter, LucideArrowRight, HabitCard, DemoHabitDialog],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  private readonly injector = inject(Injector);
  private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  private readonly demo = viewChild.required<ElementRef<HTMLElement>>('demo');
  private readonly panels = viewChildren<ElementRef<HTMLElement>>('panel');
  protected readonly showBackToTop = signal(false);

  protected readonly habits = signal([
    { id: 'walk', name: 'Salir a caminar', category: 'Cuerpo', previousDays: 7, done: true },
    { id: 'read', name: 'Leer 20 páginas', category: 'Mente', previousDays: 30, done: false },
    {
      id: 'write',
      name: 'Escribir en mi diario',
      category: 'Reflexión',
      previousDays: 6,
      done: false,
    },
  ]);

  protected readonly personalHabit = computed(() =>
    this.habits().find((habit) => habit.id === 'personal'),
  );

  protected readonly completed = computed(() => this.habits().filter((habit) => habit.done).length);

  constructor() {
    afterRenderEffect((onCleanup) => {
      if (typeof ResizeObserver === 'undefined') return;

      // Si el contenido crece, deja pasar el excedente antes de fijar el panel.
      const sizes = new ResizeObserver((entries) => {
        for (const { target, contentRect } of entries) {
          target.parentElement?.style.setProperty('--panel-height', `${contentRect.height}px`);
        }
      });
      for (const panel of this.panels()) sizes.observe(panel.nativeElement);
      onCleanup(() => sizes.disconnect());
    });

    afterRenderEffect((onCleanup) => {
      if (typeof IntersectionObserver === 'undefined') return;

      // Al saltar a #metodo, el borde inferior de la portada queda justo en 0.
      const observer = new IntersectionObserver(
        ([entry]) => this.showBackToTop.set(!entry.isIntersecting),
        { rootMargin: '-1px 0px 0px' },
      );
      observer.observe(this.hero().nativeElement);
      onCleanup(() => observer.disconnect());
    });
  }

  // El navegador puede considerar visible un control tapado por el siguiente panel.
  protected revealFocusedControl(event: FocusEvent) {
    const target = event.target;
    if (
      !(target instanceof HTMLElement) ||
      !target.matches(':focus-visible') ||
      target.closest('dialog')
    ) {
      return;
    }

    const panel = target.closest('.panel');
    const section = panel?.closest('section');
    if (!panel || !section) return;

    const header = section.querySelector('header')?.offsetHeight ?? 0;
    const control = (target.closest('label') ?? target).getBoundingClientRect();
    const frame = section.getBoundingClientRect();
    const height = window.innerHeight;
    if (control.top >= header && control.bottom <= Math.min(height, frame.bottom)) return;

    // Centra el control en la zona de lectura sin avanzar a la sección siguiente.
    const localTop = control.top - panel.getBoundingClientRect().top;
    const center = localTop - (height + header - control.height) / 2;
    const offset = Math.max(0, Math.min(center, frame.height - height));
    window.scrollBy({ top: frame.top + offset, behavior: 'instant' });
  }

  protected setHabitDone(id: string, done: boolean) {
    this.habits.update((habits) =>
      habits.map((habit) => (habit.id === id ? { ...habit, done } : habit)),
    );
  }

  protected setPersonalHabit(name: string | null) {
    const examples = this.habits().filter((habit) => habit.id !== 'personal');
    if (name === null) {
      this.habits.set(examples);
      return;
    }

    const done = this.personalHabit()?.done ?? false;
    this.habits.set([
      { id: 'personal', name, category: 'Personal', previousDays: 0, done },
      ...examples,
    ]);

    afterNextRender(
      () => {
        const demo = this.demo().nativeElement;
        demo.querySelector('input')?.focus({ preventScroll: true });
        demo.scrollIntoView({ block: 'start' });
      },
      { injector: this.injector },
    );
  }
}
