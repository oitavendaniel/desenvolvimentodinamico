import { AbstractControl, ValidationErrors } from '@angular/forms';

export function validarDataNascimento(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  const data = new Date(
    control.value + 'T00:00:00'
  );

  const minimo = new Date(
    '1920-01-01T00:00:00'
  );

  const maximo = new Date(
    '2002-12-31T00:00:00'
  );

  if (data < minimo) {
    return { dataMinima: true };
  }

  if (data > maximo) {
    return { dataMaxima: true };
  }

  return null;
}


export function validarApenasNumeros(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d+$/.test(control.value)) {
    return { apenasNumeros: true };
  }

  return null;
}


export function validarCpf(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d{11}$/.test(control.value)) {
    return { cpfInvalido: true };
  }

  return null;
}


export function validarRg(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d{1,11}$/.test(control.value)) {
    return { rgInvalido: true };
  }

  return null;
}


export function validarTelefone(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d{10,11}$/.test(control.value)) {
    return { telefoneInvalido: true };
  }

  return null;
}


export function validarCelular(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d{11}$/.test(control.value)) {
    return { celularInvalido: true };
  }

  return null;
}


export function validarCep(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d{8}$/.test(control.value)) {
    return { cepInvalido: true };
  }

  return null;
}


export function validarNumero(
  control: AbstractControl
): ValidationErrors | null {

  if (!control.value) {
    return null;
  }

  if (!/^\d+$/.test(control.value)) {
    return { numeroInvalido: true };
  }

  return null;
}