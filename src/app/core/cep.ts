import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, throwError } from 'rxjs';

export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

interface ViaCepDTO {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string;
}

@Injectable({
  providedIn: 'root',
})
export class Cep {
  private http = inject(HttpClient);

  buscar(cep: string): Observable<Endereco | null> {
    const digitos = cep.replace(/\D/g, '');
    if (digitos.length !== 8) {
      return throwError(() => new Error('Informe um CEP com oito dígitos.'));
    }
    return this.http.get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`).pipe(
      map(dto => dto.erro ? null : {
        rua: dto.logradouro,
        bairro: dto.bairro,
        cidade: dto.localidade,
        uf: dto.uf
      })
    );
  }
}
