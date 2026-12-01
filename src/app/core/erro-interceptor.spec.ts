import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { API_URL, AuthService } from './auth';
import { erroInterceptor } from './erro-interceptor';

describe('erroInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;
  let sair: jasmine.Spy;
  let navigate: jasmine.Spy;

  beforeEach(() => {
    sair = jasmine.createSpy('sair');
    navigate = jasmine.createSpy('navigate').and.resolveTo(true);
    TestBed.configureTestingModule({ providers: [
      provideHttpClient(withInterceptors([erroInterceptor])),
      provideHttpClientTesting(),
      { provide: AuthService, useValue: { sair } },
      { provide: Router, useValue: { navigate } }
    ] });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it('limpa a sessao e redireciona no 401 do perfil, propagando o erro', () => {
    const erro = jasmine.createSpy('erro');
    http.get(`${API_URL}/auth/me`).subscribe({ error: erro });
    controller.expectOne(`${API_URL}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(sair).toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith(['/entrar']);
    expect(erro.calls.mostRecent().args[0].status).toBe(401);
  });

  for (const caso of [
    { url: `${API_URL}/auth/login`, status: 400 },
    { url: 'https://viacep.com.br/ws/40140110/json/', status: 401 }
  ]) {
    it(`preserva a sessao para ${caso.url}`, () => {
      const erro = jasmine.createSpy('erro');
      http.get(caso.url).subscribe({ error: erro });
      controller.expectOne(caso.url).flush({}, { status: caso.status, statusText: 'Error' });
      expect(sair).not.toHaveBeenCalled();
      expect(navigate).not.toHaveBeenCalled();
      expect(erro).toHaveBeenCalled();
    });
  }
});
