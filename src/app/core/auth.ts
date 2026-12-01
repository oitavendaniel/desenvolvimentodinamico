import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export const API_URL = 'https://dummyjson.com';

export interface Perfil {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface RespostaLogin extends Perfil {
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  entrar(usuario: string, senha: string) {
    return this.http.post<RespostaLogin>(
      `${API_URL}/auth/login`,
      {
        username: usuario,
        password: senha
      }
    ).pipe(
      tap(resposta => {
        localStorage.setItem('token', resposta.accessToken);
      })
    );
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  perfil() {
    return this.http.get<Perfil>(`${API_URL}/auth/me`);
  }

  sair(): void {
    localStorage.removeItem('token');
  }
}