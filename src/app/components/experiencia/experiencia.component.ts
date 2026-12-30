import { Component } from '@angular/core';
import { RevelarDirective } from '../../revelar.directive';
import { experiencias } from '../../data/portfolio';

@Component({
  selector: 'app-experiencia',
  imports: [RevelarDirective],
  template: `
    <section id="experiencia">
      <div class="faixa">
        <h2 appRevelar>Experiência</h2>
        <ol>
          @for (exp of experiencias; track exp.empresa) {
            <li appRevelar>
              <p>{{ exp.quando }}</p>
              <div>
                <h3>{{ exp.empresa }}</h3>
                <p>{{ exp.cargo }}</p>
              </div>
              <p>{{ exp.descricao }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styleUrl: './experiencia.component.scss',
})
export class ExperienciaComponent {
  readonly experiencias = experiencias;
}
