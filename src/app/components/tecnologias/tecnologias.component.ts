import { Component } from '@angular/core';
import { ferramentas, principais } from '../../data/portfolio';

@Component({
  selector: 'app-tecnologias',
  template: `
    <section class="faixa" id="tecnologias">
      <h2>Tecnologias</h2>
      <ul class="principais">
        @for (nome of principais; track nome) {
          <li>{{ nome }}</li>
        }
      </ul>
      <dl>
        @for (grupo of ferramentas; track grupo.area) {
          <div>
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
