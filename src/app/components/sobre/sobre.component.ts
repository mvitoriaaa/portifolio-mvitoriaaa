import { Component } from '@angular/core';
import { eventos, ferramentas, formacoes } from '../../data/portfolio';

@Component({
  selector: 'app-sobre',
  template: `
    <section class="faixa" id="sobre">
      <h2>Sobre</h2>
      <div class="colunas">
        <div class="historia">
          <p>
            Comecei no Técnico em Informática e logo passei a ensinar: fui instrutora na Microlins.
            Depois fiz sistemas sob encomenda para a Sagatti, criei a loja online da Amazonas Refrilar e
            monitorei servidores na DigiBoard. Hoje sou desenvolvedora júnior na Foxconn.
          </p>
          <p>
            Gosto de fazer produtos que resolvem problemas reais, com código limpo e telas que as
            pessoas usam sem esforço.
          </p>
          <p>{{ eventos }}</p>
        </div>
        <dl>
          @for (grupo of ferramentas; track grupo.area) {
            <div>
              <dt>{{ grupo.area }}</dt>
              <dd>{{ grupo.itens }}</dd>
            </div>
          }
        </dl>
      </div>

      <div class="formacao">
        @for (item of formacoes; track item.curso) {
          <article>
            <img [src]="item.logo" alt="" />
            <div>
              <h3>{{ item.curso }}</h3>
              <p>{{ item.instituicao }}</p>
              <p>{{ item.situacao }}</p>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styleUrl: './sobre.component.scss',
})
export class SobreComponent {
  readonly eventos = eventos;
  readonly ferramentas = ferramentas;
  readonly formacoes = formacoes;
}
