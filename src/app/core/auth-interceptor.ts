import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { API_URL, AuthService } from './auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const url = new URL(req.url, API_URL);
  const nossaApi = url.origin === new URL(API_URL).origin;
  const login = url.pathname === '/auth/login';
  if (!token || !nossaApi || login) return next(req);
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
