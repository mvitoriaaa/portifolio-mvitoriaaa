import { Component } from '@angular/core';

/** Um "m" feito de dois arcos. O arquivo solto fica em public/logo.svg. */
@Component({
  selector: 'app-logo',
  template: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path class="primeiro" pathLength="1" d="M6 40V22a7.75 7.75 0 0 1 15.5 0v18" />
      <path class="segundo" pathLength="1" d="M42 40V22a7.75 7.75 0 0 0-15.5 0v18" />
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; width: 36px; height: 36px; }
    path { fill: none; stroke-width: 5; stroke-linecap: round; animation: tracar 1.1s cubic-bezier(0.4, 0, 0.2, 1); }
    .primeiro { stroke: var(--azul); }
    .segundo { stroke: var(--verde); }
    @keyframes tracar {
      from { stroke-dasharray: 1; stroke-dashoffset: 1; }
      to { stroke-dasharray: 1; stroke-dashoffset: 0; }
    }
    @media (prefers-reduced-motion: reduce) { path { animation: none; } }
  `,
})
export class LogoComponent {}
