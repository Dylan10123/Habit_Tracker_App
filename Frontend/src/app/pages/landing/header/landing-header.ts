import { Component, input } from '@angular/core';

@Component({
  selector: 'app-landing-header',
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
}
