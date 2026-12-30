import { Component } from '@angular/core';
import { RevelarDirective } from '../../revelar.directive';
import { ferramentas, principais } from '../../data/portfolio';

@Component({
  selector: 'app-tecnologias',
  imports: [RevelarDirective],
  template: `
    <section class="faixa" id="tecnologias">
      <h2 appRevelar>Tecnologias</h2>
      <ul class="principais">
        @for (nome of principais; track nome) {
          <li [appRevelar]="$index">{{ nome }}</li>
        }
      </ul>
      <dl>
        @for (grupo of ferramentas; track grupo.area) {
          <div [appRevelar]="$index">
            <dt>{{ grupo.area }}</dt>
            @for (item of grupo.itens; track item) {
              <dd>{{ item }}</dd>
            }
          </div>
        }
      </dl>
    </section>
  `,
  styleUrl: './tecnologias.component.scss',
})
export class TecnologiasComponent {
  readonly principais = principais;
  readonly ferramentas = ferramentas;
}
