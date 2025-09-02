import { PsicoBankFormData } from "@/schemas/psico-bank-form";

const STORAGE_KEYS = {
  PSICO_BANK_FORM: "psicoBankForm",
  PSICO_BANK_STEP2: "psicoBankStep2",
} as const;

export interface Step2Data {
  marcacaoDinamica: string;
  conteudoMensagem: string;
}

export const saveFormDataToStorage = (data: Partial<PsicoBankFormData>): void => {
  try {
    const existingData = getFormDataFromStorage();
    const updatedData = { ...existingData, ...data };
    localStorage.setItem(STORAGE_KEYS.PSICO_BANK_FORM, JSON.stringify(updatedData));
  } catch (error) {
    console.error("Erro ao salvar dados no localStorage:", error);
  }
};

export const getFormDataFromStorage = (): Partial<PsicoBankFormData> => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PSICO_BANK_FORM);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error("Erro ao recuperar dados do localStorage:", error);
    return {};
  }
};

export const saveStep2DataToStorage = (data: Partial<Step2Data>): void => {
  try {
    const existingData = getStep2DataFromStorage();
    const updatedData = { ...existingData, ...data };
    localStorage.setItem(STORAGE_KEYS.PSICO_BANK_STEP2, JSON.stringify(updatedData));
  } catch (error) {
    console.error("Erro ao salvar dados do step 2 no localStorage:", error);
  }
};

export const getStep2DataFromStorage = (): Partial<Step2Data> => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PSICO_BANK_STEP2);
    return data ? JSON.parse(data) : {
      marcacaoDinamica: "",
      conteudoMensagem: "Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!"
    };
  } catch (error) {
    console.error("Erro ao recuperar dados do step 2 do localStorage:", error);
    return {
      marcacaoDinamica: "",
      conteudoMensagem: "Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!"
    };
  }
};

export const clearPsicoBankStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.PSICO_BANK_FORM);
    localStorage.removeItem(STORAGE_KEYS.PSICO_BANK_STEP2);
  } catch (error) {
    console.error("Erro ao limpar dados do localStorage:", error);
  }
};

export const isStep1Complete = (): boolean => {
  const formData = getFormDataFromStorage();
  
  const requiredFields: (keyof PsicoBankFormData)[] = [
    "nomeProfissional",
    "banco",
    "agencia", 
    "contaComDigito",
    "tipoConta",
    "tipoPessoa",
    "cpf",
    "telefone",
    "nomeCompleto",
    "cep",
    "estado",
    "cidade",
    "endereco",
    "numero"
  ];
  
  return requiredFields.every(field => {
    const value = formData[field];
    return value && value.trim().length > 0;
  });
};
