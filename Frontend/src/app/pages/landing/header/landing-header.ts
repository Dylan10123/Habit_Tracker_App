import { afterRenderEffect, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { LucideChevronRight, LucideMenu, LucideX } from '@lucide/angular';

@Component({
  selector: 'app-landing-header',
  imports: [LucideChevronRight, LucideMenu, LucideX],
  templateUrl: './landing-header.html',
  styleUrl: './landing-header.css',
  host: {
    class: 'fixed inset-x-0 top-0 z-30 pointer-events-none',
    '[attr.inert]': 'theme() === "navigation" ? null : ""',
    '[attr.aria-hidden]': 'theme() === "navigation" ? null : "true"',
  },
})
export class LandingHeader {
  readonly theme = input.required<'navigation' | 'hero' | 'light' | 'forest'>();
  protected readonly links = [
    { href: '#metodo', label: 'Método' },
    { href: '#progreso', label: 'Vista previa' },
  ];
  protected readonly menuOpen = signal(false);
  private readonly menu = viewChild<ElementRef<HTMLElement>>('menu');
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    afterRenderEffect((onCleanup) => {
      const menu = this.menu()?.nativeElement;
      if (!menu || !this.menuOpen()) return;

      const controller = new AbortController();
      const { signal } = controller;
      const close = () => this.menuOpen.set(false);
      const closeOutside = (event: Event) => {
        if (!event.composedPath().includes(menu)) close();
      };

      document.addEventListener('pointerdown', closeOutside, { signal });
      document.addEventListener('focusin', closeOutside, { signal });
      document.addEventListener(
        'keydown',
        (event) => {
          if (event.key !== 'Escape') return;
          close();
          this.toggle()?.nativeElement.focus({ preventScroll: true });
        },
        { signal },
      );
      window.addEventListener('scroll', close, { signal, passive: true });
      window.addEventListener('resize', close, { signal });
      onCleanup(() => controller.abort());
    });
  }
}
