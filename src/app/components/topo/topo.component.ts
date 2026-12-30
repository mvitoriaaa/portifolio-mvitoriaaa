import { Component } from '@angular/core';
import { contatos, resumo } from '../../data/portfolio';

@Component({
  selector: 'app-topo',
  template: `
    <header class="topo" id="inicio">
      <nav class="faixa" aria-label="Seções">
        <a class="nome" href="#inicio">Maria Aparecida</a>
        <a href="#projetos">Projetos</a>
        <a href="#experiencia">Experiência</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
      <div class="faixa apresentacao">
        <div class="texto">
          <h1>Desenvolvo sistemas web e cuido da infraestrutura que os mantém no ar.</h1>
          <p>
            Sou a Maria Aparecida, de Manaus. Faço da tela que a pessoa usa ao painel que avisa quando
            o servidor precisa de atenção.
          </p>
          <ul>
            @for (contato of contatos; track contato.href) {
              <li><a [href]="contato.href" target="_blank" rel="noopener">{{ contato.label }}</a></li>
            }
          </ul>
        </div>
        <div class="telas">
          <img src="assets/projetos/amazonas-refrilar-celular.webp" width="600" height="862" alt="Loja Amazonas Refrilar no celular" />
          <img src="assets/projetos/aquasafe-celular.webp" width="600" height="862" alt="AquaSafe no celular" />
        </div>
      </div>
    </header>
    <section class="resumo" aria-label="Resumo">
      <dl class="faixa">
        @for (item of resumo; track item.titulo) {
          <div>
            <dt>{{ item.titulo }}</dt>
            <dd>{{ item.texto }}</dd>
          </div>
        }
      </dl>
    </section>
  `,
  styleUrl: './topo.component.scss',
})
export class TopoComponent {
  readonly resumo = resumo;
  readonly contatos = contatos.filter((c) => c.href.startsWith('http'));
}
