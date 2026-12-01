import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-entrar',
  imports: [FormsModule],
  templateUrl: './entrar.html',
  styleUrl: './entrar.css'
})
export class Entrar {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = '';
  senha = '';
  erro = '';
  carregando = false;

  entrar(): void {
    if (this.carregando) return;

    this.erro = '';
    this.carregando = true;

    this.auth.entrar(this.usuario, this.senha).subscribe({
      next: () => {
        this.carregando = false;
        this.router.navigate(['/perfil']);
      },
      error: () => {
        this.carregando = false;
        this.erro = 'Não foi possível entrar. Confira usuário e senha e tente novamente.';
      }
    });
  }
}