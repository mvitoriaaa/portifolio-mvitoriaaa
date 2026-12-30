import { Component } from '@angular/core';

/** Um "M" com o "V" de Vitória encaixado no meio. O arquivo solto fica em public/logo.svg. */
@Component({
  selector: 'app-logo',
  template: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path class="m" d="M4 8h8v32H4zM36 8h8v32h-8z" />
      <path class="v" d="M14 8h7l3 15 3-15h7l-7 26h-6z" />
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; width: 36px; height: 36px; }
    .m { fill: var(--azul); }
    .v { fill: var(--verde); animation: encaixar 0.7s 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) backwards; }
    @keyframes encaixar { from { opacity: 0; transform: translateY(-14px); } }
    @media (prefers-reduced-motion: reduce) { .v { animation: none; } }
  `,
})
export class LogoComponent {}
