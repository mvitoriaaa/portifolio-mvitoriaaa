import { Component } from '@angular/core';
import { contatos } from '../../data/portfolio';

@Component({
  selector: 'app-contato',
  template: `
    <footer id="contato">
      <div class="faixa">
        <h2>Vamos conversar?</h2>
        <p>Estou aberta a estágio, vaga júnior, freelas e colaborações em projetos.</p>
        <ul>
          @for (contato of contatos; track contato.href) {
            <li><a [href]="contato.href" target="_blank" rel="noopener">{{ contato.label }}</a></li>
          }
        </ul>
        <p class="assinatura">Maria Aparecida, Manaus, {{ ano }}</p>
      </div>
    </footer>
  `,
  styleUrl: './contato.component.scss',
})
export class ContatoComponent {
  readonly contatos = contatos;
  readonly ano = new Date().getFullYear();
}
