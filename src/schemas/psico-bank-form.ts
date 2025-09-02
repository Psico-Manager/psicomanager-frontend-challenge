import { z } from "zod";

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

const telefoneRegex = /^\(\d{2}\) \d{4,5}-\d{4}$/;

const cepRegex = /^\d{5}-\d{3}$/;

export const psicoBankFormSchema = z.object({
  nomeProfissional: z
    .string()
    .min(2, "Nome profissional deve ter pelo menos 2 caracteres")
    .max(100, "Nome profissional deve ter no máximo 100 caracteres"),
  
  banco: z
    .string()
    .min(1, "Selecione um banco"),
  
  agencia: z
    .string()
    .min(3, "Agência deve ter pelo menos 3 dígitos")
    .max(6, "Agência deve ter no máximo 6 dígitos")
    .regex(/^\d+$/, "Agência deve conter apenas números"),
  
  contaComDigito: z
    .string()
    .min(4, "Conta deve ter pelo menos 4 dígitos")
    .max(15, "Conta deve ter no máximo 15 caracteres"),
  
  tipoConta: z
    .string()
    .min(1, "Selecione o tipo de conta"),
  
  tipoPessoa: z
    .string()
    .min(1, "Selecione o tipo de pessoa"),
  
  cpf: z
    .string()
    .regex(cpfRegex, "CPF deve estar no formato 000.000.000-00"),
  
  telefone: z
    .string()
    .regex(telefoneRegex, "Telefone deve estar no formato (00) 00000-0000"),
  
  nomeCompleto: z
    .string()
    .min(2, "Nome completo deve ter pelo menos 2 caracteres")
    .max(100, "Nome completo deve ter no máximo 100 caracteres"),
  
  cep: z
    .string()
    .regex(cepRegex, "CEP deve estar no formato 00000-000"),
  
  estado: z
    .string()
    .min(1, "Selecione um estado"),
  
  cidade: z
    .string()
    .min(2, "Cidade deve ter pelo menos 2 caracteres")
    .max(100, "Cidade deve ter no máximo 100 caracteres"),
  
  endereco: z
    .string()
    .min(5, "Endereço deve ter pelo menos 5 caracteres")
    .max(200, "Endereço deve ter no máximo 200 caracteres"),
  
  numero: z
    .string()
    .min(1, "Número é obrigatório")
    .max(10, "Número deve ter no máximo 10 caracteres"),
});

export type PsicoBankFormData = z.infer<typeof psicoBankFormSchema>;

export const step2Schema = z.object({
  marcacaoDinamica: z
    .string()
    .min(1, "Selecione uma marcação dinâmica"),
  
  conteudoMensagem: z
    .string()
    .min(10, "Mensagem deve ter pelo menos 10 caracteres")
    .max(1000, "Mensagem deve ter no máximo 1000 caracteres"),
});

export type Step2FormData = z.infer<typeof step2Schema>;
