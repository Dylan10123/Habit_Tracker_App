import { Component, input, output } from '@angular/core';
import { LucideCheck } from '@lucide/angular';
import { HabitStreak, STREAK_MILESTONES } from '../habit-streak/habit-streak';

@Component({
  selector: 'app-habit-card',
  imports: [HabitStreak, LucideCheck],
  templateUrl: './habit-card.html',
  styleUrl: './habit-card.css',
})
export class HabitCard {
  readonly name = input.required<string>();
  readonly category = input.required<string>();
  readonly days = input.required<number>();
  readonly done = input.required<boolean>();
  readonly doneChange = output<boolean>();
  protected readonly flowerDay = STREAK_MILESTONES.flower;
}
