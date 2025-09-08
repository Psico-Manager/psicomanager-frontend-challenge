import { describe, it, expect } from 'vitest';
import { accountSetupSchema } from './schema';

describe('AccountSetupStep Schema', () => {
  describe('Pessoa Física Schema', () => {
    const validPessoaFisicaData = {
      typeOfPerson: 'pessoa-fisica' as const,
      accountBank: 'banco-do-brasil',
      accountType: 'corrente',
      accountAgency: '1234',
      accountWithDigit: '12345-6',
      cpf: '11144477735', // Valid CPF
      fullName: 'João da Silva',
      phone: '(11) 99999-9999',
      zipCode: '01234-567',
      stateCity: 'SP',
      city: 'São Paulo',
      address: 'Rua das Flores',
      addressNumber: '123',
    };

    it('should validate valid pessoa física data', () => {
      const result = accountSetupSchema.safeParse(validPessoaFisicaData);
      expect(result.success).toBe(true);
    });

    it('should reject invalid CPF', () => {
      const invalidData = {
        ...validPessoaFisicaData,
        cpf: '12345678901', // Invalid CPF
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject empty CPF', () => {
      const invalidData = {
        ...validPessoaFisicaData,
        cpf: '',
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject short fullName', () => {
      const invalidData = {
        ...validPessoaFisicaData,
        fullName: 'João', // Too short
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should accept different valid phone formats', () => {
      const validPhoneFormats = [
        '(11) 99999-9999',
        '11 99999-9999',
        '1199999999',
        '(11) 9999-9999',
      ];

      validPhoneFormats.forEach(phone => {
        const data = { ...validPessoaFisicaData, phone };
        const result = accountSetupSchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });

    it('should accept different valid zipCode formats', () => {
      const validZipCodes = ['01234-567', '01234567'];

      validZipCodes.forEach(zipCode => {
        const data = { ...validPessoaFisicaData, zipCode };
        const result = accountSetupSchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });
  });

  describe('Pessoa Jurídica Schema', () => {
    const validPessoaJuridicaData = {
      typeOfPerson: 'pessoa-juridica' as const,
      accountBank: 'banco-do-brasil',
      accountType: 'corrente',
      accountAgency: '1234',
      accountWithDigit: '12345-6',
      cnpj: '11222333000181', // Valid CNPJ
      razaoSocial: 'Empresa Teste LTDA',
      responsibleName: 'Maria da Silva',
      responsibleCpf: '11144477735', // Valid CPF
      phone: '(11) 99999-9999',
      zipCode: '01234-567',
      stateCity: 'SP',
      city: 'São Paulo',
      address: 'Rua das Empresas',
      addressNumber: '456',
    };

    it('should validate valid pessoa jurídica data', () => {
      const result = accountSetupSchema.safeParse(validPessoaJuridicaData);
      expect(result.success).toBe(true);
    });

    it('should reject invalid CNPJ', () => {
      const invalidData = {
        ...validPessoaJuridicaData,
        cnpj: '12345678000190', // Invalid CNPJ
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject empty CNPJ', () => {
      const invalidData = {
        ...validPessoaJuridicaData,
        cnpj: '',
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject short razaoSocial', () => {
      const invalidData = {
        ...validPessoaJuridicaData,
        razaoSocial: 'AB', // Too short
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('Common Field Validations', () => {
    it('should reject empty required fields', () => {
      const invalidData = {
        typeOfPerson: 'pessoa-fisica' as const,
        accountBank: '', // Empty required field
        accountType: 'corrente',
        accountAgency: '1234',
        accountWithDigit: '12345-6',
        cpf: '11144477735',
        fullName: 'João da Silva',
        phone: '(11) 99999-9999',
        zipCode: '01234-567',
        stateCity: 'SP',
        city: 'São Paulo',
        address: 'Rua das Flores',
        addressNumber: '123',
      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should handle missing typeOfPerson', () => {
      const invalidData = {
        accountBank: 'banco-do-brasil',
        accountType: 'corrente',

      };

      const result = accountSetupSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should handle extra fields gracefully', () => {
      const dataWithExtraFields = {
        typeOfPerson: 'pessoa-fisica' as const,
        accountBank: 'banco-do-brasil',
        accountType: 'corrente',
        accountAgency: '1234',
        accountWithDigit: '12345-6',
        cpf: '11144477735',
        fullName: 'João da Silva',
        phone: '(11) 99999-9999',
        zipCode: '01234-567',
        stateCity: 'SP',
        city: 'São Paulo',
        address: 'Rua das Flores',
        addressNumber: '123',
        extraField: 'should be ignored', // Extra field
      };

      const result = accountSetupSchema.safeParse(dataWithExtraFields);
      expect(result.success).toBe(true);
    });
  });
});