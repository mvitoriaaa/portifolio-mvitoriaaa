import { Component } from '@angular/core';
import { projetos } from '../../data/portfolio';

@Component({
  selector: 'app-projetos',
  template: `
    <section class="faixa" id="projetos">
      <h2>Projetos</h2>

      @for (projeto of comImagem; track projeto.titulo) {
        <article class="destaque">
          <div class="quadro" [style.background]="projeto.imagem!.fundo">
            <img [src]="projeto.imagem!.src" [alt]="projeto.imagem!.alt" width="1440" height="810" />
          </div>
          <div class="texto">
            <h3>{{ projeto.titulo }}</h3>
            <p class="contexto">{{ projeto.contexto }}</p>
            <p>{{ projeto.descricao }}</p>
            <p class="contexto">{{ projeto.ferramentas.join(', ') }}</p>
            <p class="links">
              @for (link of projeto.links; track link.href) {
                <a [href]="link.href" target="_blank" rel="noopener">{{ link.label }}</a>
              }
            </p>
          </div>
        </article>
      }

      <div class="lista">
        @for (projeto of semImagem; track projeto.titulo) {
          <article>
            <div>
              <h3>{{ projeto.titulo }}</h3>
              <p class="contexto">{{ projeto.contexto }}</p>
            </div>
            <div>
              <p>{{ projeto.descricao }}</p>
              <p class="contexto">{{ projeto.ferramentas.join(', ') }}</p>
            </div>
            <p class="links">
              @for (link of projeto.links; track link.href) {
                <a [href]="link.href" target="_blank" rel="noopener">{{ link.label }}</a>
              }
            </p>
          </article>
        }
      </div>
    </section>
  `,
  styleUrl: './projetos.component.scss',
})
export class ProjetosComponent {
  readonly comImagem = projetos.filter((p) => p.imagem);
  readonly semImagem = projetos.filter((p) => !p.imagem);
}
