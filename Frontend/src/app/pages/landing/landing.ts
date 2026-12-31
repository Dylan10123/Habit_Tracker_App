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
} from '@angular/core';
import { LucideArrowRight, LucideArrowUp } from '@lucide/angular';
import { HabitCard } from '../../shared/components/habit-card/habit-card';
import { DemoHabitDialog } from './demo-habit-dialog/demo-habit-dialog';
import { LandingHeader } from './header/landing-header';

@Component({
  selector: 'app-landing',
  imports: [LandingHeader, LucideArrowRight, LucideArrowUp, HabitCard, DemoHabitDialog],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  private readonly injector = inject(Injector);
  private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  private readonly demo = viewChild.required<ElementRef<HTMLElement>>('demo');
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
