import { RevelarDirective } from '../../revelar.directive';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { apiUrl } from '../../data/api';
import { LogoComponent } from '../logo/logo.component';
import { contatos } from '../../data/portfolio';

@Component({
  selector: 'app-contato',
  imports: [RevelarDirective, LogoComponent, ReactiveFormsModule],
  template: `
    <footer id="contato">
      <div class="faixa">
        <div class="colunas">
          <div>
            <h2 appRevelar>Vamos conversar?</h2>
            <p>Estou aberta a freelas e colaborações em projetos.</p>
            <ul appRevelar>
              @for (contato of contatos; track contato.href) {
                <li><a [href]="contato.href" [target]="contato.href.startsWith('http') ? '_blank' : '_self'" rel="noopener">{{ contato.label }}</a></li>
              }
            </ul>
          </div>

          @if (temApi) {
            <form [formGroup]="form" (ngSubmit)="enviar()">
              <label for="nome">Nome</label>
              <input id="nome" formControlName="nome" autocomplete="name" maxlength="100" />
              <label for="email">E-mail</label>
              <input id="email" type="email" formControlName="email" autocomplete="email" maxlength="254" />
              <label for="texto">Mensagem</label>
              <textarea id="texto" formControlName="texto" rows="5" maxlength="2000"></textarea>
              <input class="armadilha" formControlName="site" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <button type="submit" [disabled]="estado() === 'enviando'">
                {{ estado() === 'enviando' ? 'Enviando…' : 'Enviar mensagem' }}
              </button>
              <p role="status">{{ avisos[estado()] }}</p>
            </form>
          }
        </div>
        <p class="assinatura"><app-logo />Maria Vitória, Manaus, {{ ano }}</p>
      </div>
    </footer>
  `,
  styleUrl: './contato.component.scss',
})
export class ContatoComponent {
  private readonly http = inject(HttpClient);

  readonly contatos = contatos;
  readonly ano = new Date().getFullYear();
  readonly temApi = apiUrl !== '';

  readonly estado = signal<'inicial' | 'enviando' | 'enviada' | 'invalida' | 'erro'>('inicial');
  readonly avisos = {
    inicial: '',
    enviando: '',
    enviada: 'Mensagem enviada. Obrigada pelo contato!',
    invalida: 'Preencha nome, um e-mail válido e a mensagem.',
    erro: 'Não consegui enviar agora. Tente de novo mais tarde ou me chame no LinkedIn.',
  };

  readonly form = inject(FormBuilder).nonNullable.group({
    nome: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    texto: ['', [Validators.required, Validators.pattern(/\S/)]],
    site: '',
  });

  enviar(): void {
    if (this.form.invalid) {
      this.estado.set('invalida');
      return;
    }
    this.estado.set('enviando');
    this.http.post(`${apiUrl}/api/mensagens`, this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset();
        this.estado.set('enviada');
      },
      error: () => this.estado.set('erro'),
    });
  }
}
