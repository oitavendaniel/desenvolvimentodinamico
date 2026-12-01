import { PessoaModel } from './pessoa.model';

const CHAVE_PESSOAS = 'agenda-unijorge-pessoas';

export function listarPessoas(): PessoaModel[] {
  const dados = localStorage.getItem(CHAVE_PESSOAS);
  return dados === null ? [] : JSON.parse(dados);
}

export function cadastrarPessoa(pessoa: PessoaModel): void {
  const pessoas = listarPessoas();
  localStorage.setItem(CHAVE_PESSOAS, JSON.stringify([...pessoas, pessoa]));
}
