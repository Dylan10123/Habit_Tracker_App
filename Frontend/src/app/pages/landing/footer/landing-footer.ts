import { Component, input } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';

@Component({
  selector: 'app-landing-footer',
  imports: [LucideArrowUp],
  templateUrl: './landing-footer.html',
  styleUrl: './landing-footer.css',
})
export class LandingFooter {
  readonly showBackToTop = input.required<boolean>();

  // Cada icono se convierte en enlace al añadir la URL del perfil.
  protected readonly socialLinks = [
    { name: 'Instagram', url: '' },
    { name: 'X', url: '' },
    { name: 'LinkedIn', url: '' },
  ];
}
