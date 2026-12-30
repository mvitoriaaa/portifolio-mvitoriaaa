import { Component } from '@angular/core';

/** Trechos deste projeto, resumidos para caber na placa. */
const ANGULAR = `enviar(): void {
  this.estado.set('enviando');
  this.http
    .post('/api/mensagens', this.form.value)
    .subscribe({
      next: () => this.estado.set('enviada'),
      error: () => this.estado.set('erro'),
    });
}`;

const SPRING = `@PostMapping
@ResponseStatus(HttpStatus.CREATED)
void enviar(@Valid @RequestBody
            NovaMensagem nova) {
  mensagens.save(new Mensagem(
      nova.nome(), nova.email(),
      nova.texto(), Instant.now()));
}`;

/** O formulário de contato deste site, aberto em camadas: tela, Angular, Spring Boot e banco. */
@Component({
  selector: 'app-camadas',
  template: `
    <div class="pilha" role="img" aria-label="Um formulário aberto em camadas: tela, Angular, Spring Boot e banco de dados">
      <div class="placa">
        <b>Banco de dados</b>
        <table>
          <tr><th>id</th><th>nome</th><th>recebida_em</th></tr>
          <tr><td>1</td><td>Ana</td><td>09:12</td></tr>
          <tr><td>2</td><td>João</td><td>10:40</td></tr>
          <tr><td>3</td><td>Rita</td><td>11:05</td></tr>
        </table>
      </div>
      <div class="placa"><b>Spring Boot</b><pre>{{ spring }}</pre></div>
      <div class="placa"><b>Angular</b><pre>{{ angular }}</pre></div>
      <div class="placa tela">
        <b>Vamos conversar?</b>
        <span>Nome</span><i>Ana</i>
        <span>Mensagem</span><i class="alto">Oi, Maria Vitória! Gostei do seu portfólio.</i>
        <em>Enviar mensagem</em>
      </div>
    </div>
  `,
  styleUrl: './camadas.component.scss',
})
export class CamadasComponent {
  readonly angular = ANGULAR;
  readonly spring = SPRING;
}
