import { Component } from '@angular/core';
import { RevelarDirective } from '../../revelar.directive';
import { eventos, formacoes } from '../../data/portfolio';

@Component({
  selector: 'app-sobre',
  imports: [RevelarDirective],
  template: `
    <section class="faixa" id="sobre">
      <h2 appRevelar>Sobre</h2>
      <div class="colunas">
        <div class="historia" appRevelar>
          <p>
            Comecei no Técnico em Informática e logo passei a ensinar: fui instrutora na Microlins.
            Depois fiz sistemas sob encomenda para a Sagatti, criei a loja online da Amazonas Refrilar e
            monitorei servidores na DigiBoard. Hoje sou desenvolvedora full stack jr. na Foxconn.
          </p>
          <p>
            Gosto de fazer produtos que resolvem problemas reais, com código limpo e telas que as
            pessoas usam sem esforço.
          </p>
          <p>{{ eventos }}</p>
        </div>
        <div class="formacao">
          @for (item of formacoes; track item.curso) {
            <article [appRevelar]="$index + 1">
              <img [src]="item.logo" alt="" />
              <div>
                <h3>{{ item.curso }}</h3>
                <p>{{ item.instituicao }}</p>
                <p>{{ item.situacao }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './sobre.component.scss',
})
export class SobreComponent {
  readonly eventos = eventos;
  readonly formacoes = formacoes;
}
