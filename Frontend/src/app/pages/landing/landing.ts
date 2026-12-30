import {
  afterRenderEffect,
  Component,
  computed,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { LucideArrowRight, LucideArrowUp } from '@lucide/angular';
import { HabitCard } from '../../shared/components/habit-card/habit-card';
import { LandingHeader } from './header/landing-header';

@Component({
  selector: 'app-landing',
  imports: [LandingHeader, LucideArrowRight, LucideArrowUp, HabitCard],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  protected readonly showBackToTop = signal(false);

  protected readonly habits = signal([
    { name: 'Salir a caminar', category: 'Cuerpo', previousDays: 7, done: true },
    { name: 'Leer 20 páginas', category: 'Mente', previousDays: 30, done: false },
    { name: 'Escribir en mi diario', category: 'Reflexión', previousDays: 6, done: false },
  ]);

  protected readonly completed = computed(
    () => this.habits().filter((habit) => habit.done).length,
  );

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

  protected setHabitDone(name: string, done: boolean) {
    this.habits.update((habits) =>
      habits.map((habit) => (habit.name === name ? { ...habit, done } : habit)),
    );
  }
}
