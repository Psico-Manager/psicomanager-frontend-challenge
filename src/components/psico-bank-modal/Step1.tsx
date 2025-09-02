"use client";
import React from 'react';
import styled from 'styled-components';
import { UseFormReturn } from 'react-hook-form';
import TextField from '@/components/text-field';
import Select from '@/components/select';
import MaskedTextField from '@/components/masked-text-field';
import { colorPalette } from '@/constants/color-palette';
import { PsicoBankFormData } from '@/schemas/psico-bank-form';

interface Step1Props {
  form: UseFormReturn<PsicoBankFormData>;
  watchedValues: PsicoBankFormData;
}

const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;


const FormRow = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: nowrap;
  width: 100%;
  
  @media (max-width: 1024px) {
    flex-wrap: wrap;
  }
`;

const AlertSection = styled.div`
  background-color: ${colorPalette.feedback.warning.light};
  border: 1px solid ${colorPalette.feedback.warning.medium};
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
`;

const AlertTitle = styled.p`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: ${colorPalette.feedback.warning.dark};
  margin: 0 0 8px 0;
`;

const AlertText = styled.p`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: ${colorPalette.feedback.warning.dark};
  margin: 0;
  line-height: 1.4;
`;

const ErrorText = styled.span`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 12px;
  color: ${colorPalette.feedback.error.medium};
  margin-top: 4px;
  display: block;
`;

const FormCol = styled.div<{ $flex?: number }>`
  flex: ${(p) => p.$flex ?? 1};
  min-width: 0;
`;

export default function Step1({ form, watchedValues }: Step1Props) {
  const { setValue, formState: { errors } } = form;

  const bancoOptions = [
    { value: "001", label: "Banco do Brasil" },
    { value: "033", label: "Santander" },
    { value: "104", label: "Caixa Econômica" },
    { value: "237", label: "Bradesco" },
    { value: "341", label: "Itaú" },
    { value: "356", label: "Banco Real" },
    { value: "422", label: "Banco Safra" },
  ];

  const tipoContaOptions = [
    { value: "corrente", label: "Conta Corrente" },
    { value: "poupanca", label: "Conta Poupança" },
  ];

  const tipoPessoaOptions = [
    { value: "fisica", label: "Pessoa Física" },
    { value: "juridica", label: "Pessoa Jurídica" },
  ];

  const estadoOptions = [
    { value: "AC", label: "Acre" },
    { value: "AL", label: "Alagoas" },
    { value: "AP", label: "Amapá" },
    { value: "AM", label: "Amazonas" },
    { value: "BA", label: "Bahia" },
    { value: "CE", label: "Ceará" },
    { value: "DF", label: "Distrito Federal" },
    { value: "ES", label: "Espírito Santo" },
    { value: "GO", label: "Goiás" },
    { value: "MA", label: "Maranhão" },
    { value: "MT", label: "Mato Grosso" },
    { value: "MS", label: "Mato Grosso do Sul" },
    { value: "MG", label: "Minas Gerais" },
    { value: "PA", label: "Pará" },
    { value: "PB", label: "Paraíba" },
    { value: "PR", label: "Paraná" },
    { value: "PE", label: "Pernambuco" },
    { value: "PI", label: "Piauí" },
    { value: "RJ", label: "Rio de Janeiro" },
    { value: "RN", label: "Rio Grande do Norte" },
    { value: "RS", label: "Rio Grande do Sul" },
    { value: "RO", label: "Rondônia" },
    { value: "RR", label: "Roraima" },
    { value: "SC", label: "Santa Catarina" },
    { value: "SP", label: "São Paulo" },
    { value: "SE", label: "Sergipe" },
    { value: "TO", label: "Tocantins" },
  ];

  return (
    <>
      <AlertSection>
        <AlertTitle>Atenção! Verifique atentamente a cada dado preenchido no cadastro de sua conta.</AlertTitle>
        <AlertText>
          • Caso exista qualquer erro na conta de destino (CPF), verifique se a sua conta corrente é 
          CPF e preencha o CPF correto do responsável da conta.<br/>
          • O preenchimento incorreto das informações pode trazer transtornos no momento da 
          transferência do valor para essa conta corrente.<br/>
          • Preencha com calma para não ocorrer erros.
        </AlertText>
      </AlertSection>

      <FormSection>
        <FormRow>
          <FormCol $flex={1}>
            <TextField
              label="Profissional *"
              value={watchedValues.nomeProfissional}
              onChange={(value) => setValue("nomeProfissional", value)}
              disabled
              error={!!errors.nomeProfissional}
            />
            {errors.nomeProfissional && (
              <ErrorText>{errors.nomeProfissional.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
      </FormSection>

      <FormSection>
        <FormRow>
          <FormCol $flex={1}>
            <Select
              label="Banco *"
              options={bancoOptions}
              value={watchedValues.banco}
              onChange={(value) => setValue("banco", value)}
              placeholder="Selecione"
            />
            {errors.banco && (
              <ErrorText>{errors.banco.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <Select
              label="Tipo de conta *"
              options={tipoContaOptions}
              value={watchedValues.tipoConta}
              onChange={(value) => setValue("tipoConta", value)}
              placeholder="Selecione"
            />
            {errors.tipoConta && (
              <ErrorText>{errors.tipoConta.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
        
        <FormRow>
          <FormCol $flex={1}>
            <TextField
              label="Agência *"
              value={watchedValues.agencia}
              onChange={(value) => setValue("agencia", value)}
              placeholder="Digite aqui"
              error={!!errors.agencia}
            />
            {errors.agencia && (
              <ErrorText>{errors.agencia.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <TextField
              label="Conta com dígito *"
              value={watchedValues.contaComDigito}
              onChange={(value) => setValue("contaComDigito", value)}
              placeholder="Digite aqui"
              error={!!errors.contaComDigito}
            />
            {errors.contaComDigito && (
              <ErrorText>{errors.contaComDigito.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
      </FormSection>

      <FormSection>
        <FormRow>
          <FormCol $flex={1}>
            <Select
              label="Tipo de pessoa *"
              options={tipoPessoaOptions}
              value={watchedValues.tipoPessoa}
              onChange={(value) => setValue("tipoPessoa", value)}
              placeholder="Pessoa Física"
            />
            {errors.tipoPessoa && (
              <ErrorText>{errors.tipoPessoa.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <MaskedTextField
              label="CPF *"
              value={watchedValues.cpf}
              onChange={(value) => setValue("cpf", value)}
              placeholder="000.000.000-00"
              mask="cpf"
              error={!!errors.cpf}
            />
            {errors.cpf && (
              <ErrorText>{errors.cpf.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <MaskedTextField
              label="Telefone *"
              value={watchedValues.telefone}
              onChange={(value) => setValue("telefone", value)}
              placeholder="(00) 00000-0000"
              mask="telefone"
              error={!!errors.telefone}
            />
            {errors.telefone && (
              <ErrorText>{errors.telefone.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
        
        <FormRow>
          <FormCol $flex={1}>
            <TextField
              label="Nome completo *"
              value={watchedValues.nomeCompleto}
              onChange={(value) => setValue("nomeCompleto", value)}
              placeholder="Digite aqui"
              error={!!errors.nomeCompleto}
            />
            {errors.nomeCompleto && (
              <ErrorText>{errors.nomeCompleto.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
      </FormSection>

      <FormSection>
        <FormRow>
          <FormCol $flex={1}>
            <MaskedTextField
              label="CEP *"
              value={watchedValues.cep}
              onChange={(value) => setValue("cep", value)}
              placeholder="00000-000"
              mask="cep"
              error={!!errors.cep}
            />
            {errors.cep && (
              <ErrorText>{errors.cep.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <Select
              label="Estado *"
              options={estadoOptions}
              value={watchedValues.estado}
              onChange={(value) => setValue("estado", value)}
              placeholder="Selecione"
            />
            {errors.estado && (
              <ErrorText>{errors.estado.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <TextField
              label="Cidade *"
              value={watchedValues.cidade}
              onChange={(value) => setValue("cidade", value)}
              placeholder="Digite aqui"
              error={!!errors.cidade}
            />
            {errors.cidade && (
              <ErrorText>{errors.cidade.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
        
        <FormRow>
          <FormCol $flex={2}>
            <TextField
              label="Endereço *"
              value={watchedValues.endereco}
              onChange={(value) => setValue("endereco", value)}
              placeholder="Digite aqui"
              error={!!errors.endereco}
            />
            {errors.endereco && (
              <ErrorText>{errors.endereco.message}</ErrorText>
            )}
          </FormCol>
          
          <FormCol $flex={1}>
            <TextField
              label="Número *"
              value={watchedValues.numero}
              onChange={(value) => setValue("numero", value)}
              placeholder="Digite aqui"
              error={!!errors.numero}
            />
            {errors.numero && (
              <ErrorText>{errors.numero.message}</ErrorText>
            )}
          </FormCol>
        </FormRow>
      </FormSection>
    </>
  );
}
