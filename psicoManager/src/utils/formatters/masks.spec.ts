import { describe, it, expect } from 'vitest';
import {
  applyMask,
  removeFormatting,
  formatCPF,
  formatCNPJ,
  formatPhone,
  formatCEP,
} from './masks';

describe('masks', () => {
  describe('applyMask', () => {
    it('deve aplicar máscara de CPF corretamente', () => {
      expect(applyMask('12345678901', '999.999.999-99')).toBe('123.456.789-01');
    });

    it('deve aplicar máscara de telefone corretamente', () => {
      expect(applyMask('11999887766', '(99) 99999-9999')).toBe('(11) 99988-7766');
    });

    it('deve aplicar máscara de CNPJ corretamente', () => {
      expect(applyMask('12345678000195', '99.999.999/9999-99')).toBe('12.345.678/0001-95');
    });

    it('deve aplicar máscara de CEP corretamente', () => {
      expect(applyMask('01234567', '99999-999')).toBe('01234-567');
    });

    it('deve parar quando não há mais dígitos', () => {
      expect(applyMask('123', '999.999.999-99')).toBe('123');
    });

    it('deve ignorar caracteres não numéricos na entrada', () => {
      expect(applyMask('123abc456def789', '999.999.999')).toBe('123.456.789');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(applyMask('', '999.999.999-99')).toBe('');
    });

    it('deve lidar com entrada apenas com caracteres não numéricos', () => {
      expect(applyMask('abc', '999.999.999-99')).toBe('');
    });
  });

  describe('removeFormatting', () => {
    it('deve remover formatação de CPF', () => {
      expect(removeFormatting('123.456.789-01')).toBe('12345678901');
    });

    it('deve remover formatação de telefone', () => {
      expect(removeFormatting('(11) 99988-7766')).toBe('11999887766');
    });

    it('deve remover formatação de CNPJ', () => {
      expect(removeFormatting('12.345.678/0001-95')).toBe('12345678000195');
    });

    it('deve remover formatação de CEP', () => {
      expect(removeFormatting('01234-567')).toBe('01234567');
    });

    it('deve manter apenas dígitos de string com caracteres mistos', () => {
      expect(removeFormatting('abc123def456')).toBe('123456');
    });

    it('deve retornar string vazia para entrada sem dígitos', () => {
      expect(removeFormatting('abcdef')).toBe('');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(removeFormatting('')).toBe('');
    });
  });

  describe('formatCPF', () => {
    it('deve formatar CPF válido', () => {
      expect(formatCPF('12345678901')).toBe('123.456.789-01');
    });

    it('deve formatar CPF com menos dígitos', () => {
      expect(formatCPF('123456789')).toBe('123.456.789');
    });

    it('deve lidar com CPF já formatado', () => {
      expect(formatCPF('123.456.789-01')).toBe('123.456.789-01');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(formatCPF('')).toBe('');
    });
  });

  describe('formatCNPJ', () => {
    it('deve formatar CNPJ válido', () => {
      expect(formatCNPJ('12345678000195')).toBe('12.345.678/0001-95');
    });

    it('deve formatar CNPJ com menos dígitos', () => {
      expect(formatCNPJ('1234567800019')).toBe('12.345.678/0001-9');
    });

    it('deve lidar com CNPJ já formatado', () => {
      expect(formatCNPJ('12.345.678/0001-95')).toBe('12.345.678/0001-95');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(formatCNPJ('')).toBe('');
    });
  });

  describe('formatPhone', () => {
    it('deve formatar telefone celular (11 dígitos)', () => {
      expect(formatPhone('11999887766')).toBe('(11) 99988-7766');
    });

    it('deve formatar telefone fixo (10 dígitos)', () => {
      expect(formatPhone('1133334444')).toBe('(11) 3333-4444');
    });

    it('deve lidar com telefone já formatado', () => {
      expect(formatPhone('(11) 99988-7766')).toBe('(11) 99988-7766');
    });

    it('deve formatar telefone com poucos dígitos', () => {
      expect(formatPhone('119')).toBe('(11) 9');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(formatPhone('')).toBe('');
    });

    it('deve ignorar caracteres não numéricos', () => {
      expect(formatPhone('11abc99988def7766')).toBe('(11) 99988-7766');
    });
  });

  describe('formatCEP', () => {
    it('deve formatar CEP válido', () => {
      expect(formatCEP('01234567')).toBe('01234-567');
    });

    it('deve formatar CEP com menos dígitos', () => {
      expect(formatCEP('01234')).toBe('01234');
    });

    it('deve lidar com CEP já formatado', () => {
      expect(formatCEP('01234-567')).toBe('01234-567');
    });

    it('deve retornar string vazia para entrada vazia', () => {
      expect(formatCEP('')).toBe('');
    });

    it('deve ignorar caracteres não numéricos', () => {
      expect(formatCEP('012abc34567')).toBe('01234-567');
    });
  });
});
