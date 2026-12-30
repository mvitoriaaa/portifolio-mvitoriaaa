import { Component } from '@angular/core';
import { CamadasComponent } from '../camadas/camadas.component';
import { LogoComponent } from '../logo/logo.component';
import { contatos, curriculo, resumo } from '../../data/portfolio';

@Component({
  selector: 'app-topo',
  imports: [CamadasComponent, LogoComponent],
  template: `
    <div class="menu">
      <nav class="faixa" aria-label="Seções">
        <a class="nome" href="#inicio"><app-logo />Maria Vitória</a>
        <a href="#tecnologias">Tecnologias</a>
        <a href="#projetos">Projetos</a>
        <a href="#experiencia">Experiência</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
    </div>
    <header id="inicio" class="faixa">
      <div class="abertura">
        <h1>Desenvolvo sistemas web, da tela ao banco de dados.</h1>
        <p>
          Sou a Maria Vitória, desenvolvedora full stack jr. na Foxconn, em Manaus. Trabalho com
          Angular, Java, Spring Boot e Python.
        </p>
        <ul>
          <li><a [href]="curriculo" download>Baixar currículo</a></li>
          @for (contato of contatos; track contato.href) {
            <li><a [href]="contato.href" target="_blank" rel="noopener">{{ contato.label }}</a></li>
          }
        </ul>
      </div>
      <app-camadas />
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
  readonly curriculo = curriculo;
  readonly resumo = resumo;
  readonly contatos = contatos.filter((c) => c.href.startsWith('http'));
}
