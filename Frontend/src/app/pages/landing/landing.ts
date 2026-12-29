import { Component, computed, signal } from '@angular/core';
import { LandingHeader } from './header/landing-header';

@Component({
  selector: 'app-landing',
  imports: [LandingHeader],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  protected readonly habits = signal([
    { name: 'Leer diez minutos', streak: 6, done: false },
    { name: 'Salir a caminar', streak: 11, done: true },
    { name: 'Escribir en mi diario', streak: 3, done: false },
  ]);

  protected readonly completed = computed(() => this.habits().filter(habit => habit.done).length);

  protected toggleHabit(name: string) {
    this.habits.update(habits =>
      habits.map(habit => habit.name === name ? { ...habit, done: !habit.done } : habit)
    );
  }
}
