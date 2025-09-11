export interface AccountFormData {
  professional: string;
  bank: string;
  accountType: string;
  agency: string;
  account: string;
  personType: "individual" | "company";
  cpf?: string;
  cnpj?: string;
  phone: string;
  fullName?: string;
  companyName?: string;
  responsibleName?: string;
  responsibleCpf?: string;
  cep: string;
  state: string;
  city: string;
  address: string;
  number: string;
}

export interface MessagingFormData {
  professional: string;
  dynamicContent: string;
  messageContent: string;
}

export interface PaymentFormData {
  professional: string;
  paymentMethods: string[];
  fineEnabled: boolean;
  finePercentage?: number;
  interestEnabled: boolean;
  interestPercentage?: number;
}

export interface WizardFormData {
  step1: Partial<AccountFormData>;
  messaging: Partial<MessagingFormData>;
  step3: Partial<PaymentFormData>;
}

export type WizardStep = 1 | 2 | 3;

export interface WizardState {
  currentStep: WizardStep;
  formData: WizardFormData;
  isValid: boolean;
  errors: Record<string, string>;
}
