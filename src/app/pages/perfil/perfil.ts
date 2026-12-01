import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cep, Endereco } from '../../core/cep';
import { Router, RouterLink } from '@angular/router';
import { AuthService, Perfil as DadosPerfil } from '../../core/auth';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink, FormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil implements OnInit {
  private cepService = inject(Cep);
  cep = '';
  endereco = signal<Endereco | null>(null);
  erroCep = signal('');
  buscandoCep = signal(false);

  private auth = inject(AuthService);
  private router = inject(Router);
  perfil = signal<DadosPerfil | null>(null);
  erro = signal('');
  carregando = signal(true);

  ngOnInit(): void {
    this.auth.perfil().subscribe({
      next: perfil => {
        this.perfil.set(perfil);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar o perfil. Entre novamente.');
        this.carregando.set(false);
      }
    });
  }

  buscarCep(): void {
    if (this.buscandoCep()) return;
    this.endereco.set(null);
    this.erroCep.set('');
    if (this.cep.replace(/\D/g, '').length !== 8) {
      this.erroCep.set('Informe um CEP com oito d\u00edgitos.');
      return;
    }
    this.buscandoCep.set(true);
    this.cepService.buscar(this.cep).subscribe({
      next: endereco => {
        this.endereco.set(endereco);
        if (!endereco) this.erroCep.set('CEP n\u00e3o encontrado.');
        this.buscandoCep.set(false);
      },
      error: () => {
        this.erroCep.set('N\u00e3o foi poss\u00edvel consultar o CEP. Tente novamente.');
        this.buscandoCep.set(false);
      }
    });
  }

  sair(): void {
    this.auth.sair();
    this.router.navigate(['/entrar']);
  }
}
