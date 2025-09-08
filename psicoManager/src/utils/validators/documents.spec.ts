import { describe, it, expect } from 'vitest';
import {
  validateCPF,
  validateCNPJ,
  validateEmail,
  validatePhone,
  validateCEP,
} from './documents';

describe('validators/documents', () => {
  describe('validateCPF', () => {
    it('deve validar CPF válido sem formatação', () => {
      expect(validateCPF('11144477735')).toBe(true);
      expect(validateCPF('12345678909')).toBe(true);
    });

    it('deve validar CPF válido com formatação', () => {
      expect(validateCPF('111.444.777-35')).toBe(true);
      expect(validateCPF('123.456.789-09')).toBe(true);
    });

    it('deve rejeitar CPF inválido', () => {
      expect(validateCPF('12345678901')).toBe(false);
      expect(validateCPF('123.456.789-01')).toBe(false);
    });

    it('deve rejeitar CPF com sequência repetida', () => {
      expect(validateCPF('11111111111')).toBe(false);
      expect(validateCPF('000.000.000-00')).toBe(false);
      expect(validateCPF('999.999.999-99')).toBe(false);
    });

    it('deve rejeitar CPF com menos de 11 dígitos', () => {
      expect(validateCPF('1234567890')).toBe(false);
      expect(validateCPF('123.456.789')).toBe(false);
    });

    it('deve rejeitar CPF com mais de 11 dígitos', () => {
      expect(validateCPF('123456789012')).toBe(false);
      expect(validateCPF('123.456.789-012')).toBe(false);
    });

    it('deve rejeitar string vazia', () => {
      expect(validateCPF('')).toBe(false);
    });

    it('deve rejeitar entrada apenas com caracteres não numéricos', () => {
      expect(validateCPF('abcdefghijk')).toBe(false);
    });
  });

  describe('validateCNPJ', () => {
    it('deve validar CNPJ válido sem formatação', () => {
      expect(validateCNPJ('11222333000181')).toBe(true);
      expect(validateCNPJ('11444777000161')).toBe(true);
    });

    it('deve validar CNPJ válido com formatação', () => {
      expect(validateCNPJ('11.222.333/0001-81')).toBe(true);
      expect(validateCNPJ('11.444.777/0001-61')).toBe(true);
    });

    it('deve rejeitar CNPJ inválido', () => {
      expect(validateCNPJ('12345678000190')).toBe(false);
      expect(validateCNPJ('12.345.678/0001-90')).toBe(false);
    });

    it('deve rejeitar CNPJ com sequência repetida', () => {
      expect(validateCNPJ('11111111111111')).toBe(false);
      expect(validateCNPJ('00.000.000/0000-00')).toBe(false);
    });

    it('deve rejeitar CNPJ com menos de 14 dígitos', () => {
      expect(validateCNPJ('1122233300018')).toBe(false);
      expect(validateCNPJ('11.222.333/0001-8')).toBe(false);
    });

    it('deve rejeitar CNPJ com mais de 14 dígitos', () => {
      expect(validateCNPJ('112223330001811')).toBe(false);
      expect(validateCNPJ('11.222.333/0001-811')).toBe(false);
    });

    it('deve rejeitar string vazia', () => {
      expect(validateCNPJ('')).toBe(false);
    });

    it('deve rejeitar entrada apenas com caracteres não numéricos', () => {
      expect(validateCNPJ('abcdefghijklmn')).toBe(false);
    });
  });

  describe('validateEmail', () => {
    it('deve validar emails válidos', () => {
      expect(validateEmail('user@example.com')).toBe(true);
      expect(validateEmail('test.email@domain.co.uk')).toBe(true);
      expect(validateEmail('user123@test-domain.org')).toBe(true);
      expect(validateEmail('a@b.co')).toBe(true);
    });

    it('deve rejeitar emails inválidos', () => {
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('user@')).toBe(false);
      expect(validateEmail('@domain.com')).toBe(false);
      expect(validateEmail('user@domain')).toBe(false);
      expect(validateEmail('user@.com')).toBe(false);
      expect(validateEmail('user.domain.com')).toBe(false);
    });

    it('deve rejeitar email com espaços', () => {
      expect(validateEmail('user @example.com')).toBe(false);
      expect(validateEmail('user@ example.com')).toBe(false);
      expect(validateEmail('user@example .com')).toBe(false);
    });

    it('deve rejeitar string vazia', () => {
      expect(validateEmail('')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('deve validar telefone celular (11 dígitos)', () => {
      expect(validatePhone('11999887766')).toBe(true);
      expect(validatePhone('21987654321')).toBe(true);
    });

    it('deve validar telefone fixo (10 dígitos)', () => {
      expect(validatePhone('1133334444')).toBe(true);
      expect(validatePhone('2133334444')).toBe(true);
    });

    it('deve validar telefone com formatação', () => {
      expect(validatePhone('(11) 99988-7766')).toBe(true);
      expect(validatePhone('(11) 3333-4444')).toBe(true);
    });

    it('deve rejeitar telefone com poucos dígitos', () => {
      expect(validatePhone('119999')).toBe(false);
      expect(validatePhone('(11) 9999')).toBe(false);
    });

    it('deve rejeitar telefone com muitos dígitos', () => {
      expect(validatePhone('119999887766123')).toBe(false);
      expect(validatePhone('(11) 99988-77661')).toBe(false);
    });

    it('deve rejeitar string vazia', () => {
      expect(validatePhone('')).toBe(false);
    });

    it('deve rejeitar entrada apenas com caracteres não numéricos', () => {
      expect(validatePhone('abcdefghij')).toBe(false);
    });
  });

  describe('validateCEP', () => {
    it('deve validar CEP válido sem formatação', () => {
      expect(validateCEP('01234567')).toBe(true);
      expect(validateCEP('12345678')).toBe(true);
    });

    it('deve validar CEP válido com formatação', () => {
      expect(validateCEP('01234-567')).toBe(true);
      expect(validateCEP('12345-678')).toBe(true);
    });

    it('deve rejeitar CEP com menos de 8 dígitos', () => {
      expect(validateCEP('0123456')).toBe(false);
      expect(validateCEP('01234-56')).toBe(false);
    });

    it('deve rejeitar CEP com mais de 8 dígitos', () => {
      expect(validateCEP('012345678')).toBe(false);
      expect(validateCEP('01234-5678')).toBe(false);
    });

    it('deve rejeitar string vazia', () => {
      expect(validateCEP('')).toBe(false);
    });

    it('deve rejeitar entrada apenas com caracteres não numéricos', () => {
      expect(validateCEP('abcdefgh')).toBe(false);
    });

    it('deve lidar com formatação mista', () => {
      expect(validateCEP('01abc234def567')).toBe(true); // Remove não-dígitos: '01234567' = 8 dígitos = válido
    });
  });
});
