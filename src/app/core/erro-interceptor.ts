import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL, AuthService } from './auth';

export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const url = new URL(req.url, API_URL);
  const nossaApi = url.origin === new URL(API_URL).origin;

  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401 && nossaApi && url.pathname !== '/auth/login') {
        auth.sair();
        void router.navigate(['/entrar']);
      }
      return throwError(() => erro);
    })
  );
};
