import { Component, computed, signal } from '@angular/core';
import { RevelarDirective } from '../../revelar.directive';
import { filtros, projetos } from '../../data/portfolio';

@Component({
  selector: 'app-projetos',
  imports: [RevelarDirective],
  template: `
    <section class="faixa" id="projetos">
      <h2 appRevelar>Projetos</h2>

      <div class="filtros" role="group" aria-label="Filtrar projetos por tecnologia">
        <button type="button" [attr.aria-pressed]="!filtro()" (click)="filtro.set('')">Todos</button>
        @for (nome of filtros; track nome) {
          <button type="button" [attr.aria-pressed]="filtro() === nome" (click)="filtro.set(nome)">{{ nome }}</button>
        }
      </div>

      @for (projeto of comImagem(); track projeto.titulo) {
        <article class="destaque" appRevelar>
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
        @for (projeto of semImagem(); track projeto.titulo) {
          <article appRevelar>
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
  readonly filtros = filtros;
  readonly filtro = signal('');
  private readonly visiveis = computed(() =>
    projetos.filter((p) => !this.filtro() || p.ferramentas.includes(this.filtro())),
  );
  readonly comImagem = computed(() => this.visiveis().filter((p) => p.imagem));
  readonly semImagem = computed(() => this.visiveis().filter((p) => !p.imagem));
}
