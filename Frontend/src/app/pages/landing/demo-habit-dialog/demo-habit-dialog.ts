import { Component, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { LucideSprout, LucideX } from '@lucide/angular';

@Component({
  selector: 'app-demo-habit-dialog',
  imports: [LucideSprout, LucideX],
  templateUrl: './demo-habit-dialog.html',
})
export class DemoHabitDialog {
  readonly habitName = input.required<string>();
  readonly habitChange = output<string | null>();
  protected readonly draft = signal('');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open() {
    this.draft.set(this.habitName());
    this.dialog().nativeElement.showModal();
  }
}
