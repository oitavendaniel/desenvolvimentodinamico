import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { listarPessoas } from '../pessoa/pessoa.armazenamento';
import { PessoaModel } from '../pessoa/pessoa.model';

@Component({
  selector: 'app-participantes',
  imports: [RouterLink],
  styleUrl: './participantes.css',
  template: `
    <section class="participantes" aria-labelledby="titulo-participantes">
      <header class="cabecalho">
        <h2 id="titulo-participantes">Participantes</h2>
        <a class="acao" routerLink="/pessoa">Cadastrar pessoa</a>
      </header>

      @if (erroAoCarregar) {
        <p class="mensagem erro" role="alert">Não foi possível carregar os cadastros deste navegador.</p>
      } @else if (pessoas.length) {
        <ul class="lista">
          @for (pessoa of pessoas; track $index) {
            <li>{{ pessoa.nomeCompleto }}</li>
          }
        </ul>
      } @else {
        <p class="mensagem">Nenhuma pessoa cadastrada neste navegador.</p>
      }
    </section>
  `
})
export class Participantes {
  pessoas: PessoaModel[] = [];
  erroAoCarregar = false;

  constructor() {
    try {
      this.pessoas = listarPessoas();
    } catch {
      this.erroAoCarregar = true;
    }
  }
}
