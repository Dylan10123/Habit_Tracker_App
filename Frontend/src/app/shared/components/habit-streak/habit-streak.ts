import { Component, input } from '@angular/core';

export const STREAK_MILESTONES = { leaves: [1, 7, 14], flower: 31 } as const;

@Component({
  selector: 'app-habit-streak',
  templateUrl: './habit-streak.html',
  styleUrl: './habit-streak.css',
})
export class HabitStreak {
  readonly days = input.required<number>();
  protected readonly milestones = STREAK_MILESTONES;
}
