import { Component } from '@angular/core';
import { TopoComponent } from './components/topo/topo.component';
import { TecnologiasComponent } from './components/tecnologias/tecnologias.component';
import { ProjetosComponent } from './components/projetos/projetos.component';
import { ExperienciaComponent } from './components/experiencia/experiencia.component';
import { SobreComponent } from './components/sobre/sobre.component';
import { ContatoComponent } from './components/contato/contato.component';

@Component({
  selector: 'app-root',
  imports: [TopoComponent, TecnologiasComponent, ProjetosComponent, ExperienciaComponent, SobreComponent, ContatoComponent],
  template: `
    <app-topo />
    <main>
      <app-tecnologias />
      <app-projetos />
      <app-experiencia />
      <app-sobre />
    </main>
    <app-contato />
  `,
})
export class AppComponent {}
