import { TestBed } from '@angular/core/testing';
import { HabitCard } from './habit-card';

describe('HabitCard', () => {
  it('fills one leaf per milestone and blooms only after day 30', () => {
    const fixture = TestBed.createComponent(HabitCard);
    const card = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('name', 'Leer');
    fixture.componentRef.setInput('category', 'Mente');
    fixture.componentRef.setInput('done', false);

    for (const [days, leaves] of [
      [0, 0],
      [1, 1],
      [6, 1],
      [7, 2],
      [13, 2],
      [14, 3],
      [30, 3],
      [31, 3],
      [34, 3],
    ]) {
      fixture.componentRef.setInput('days', days);
      fixture.detectChanges();
      expect(card.querySelectorAll('.bud.active:not(.flower)')).toHaveLength(leaves);
      expect(card.querySelector('.flower')?.classList.contains('active')).toBe(days > 30);
      expect(card.querySelector('label')?.classList.contains('flowering')).toBe(days > 30);
    }

    expect(card.querySelector('input')?.checked).toBe(false);
  });
});
