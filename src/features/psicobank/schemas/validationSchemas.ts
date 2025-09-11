import { z } from "zod";

const CPF_REGEX = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
const PHONE_REGEX = /^\(\d{2}\) \d{4,5}-\d{4}$/;
const CEP_REGEX = /^\d{5}-\d{3}$/;
const CNPJ_REGEX = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;

const requiredMessage = "Este campo é obrigatório";

export const accountFormSchema = z
  .object({
    professional: z.string().min(1, requiredMessage),
    bank: z.string().min(1, requiredMessage),
    accountType: z.string().min(1, requiredMessage),
    agency: z.string().min(1, requiredMessage),
    account: z.string().min(1, requiredMessage),
    email: z.string().min(1, requiredMessage).email("Email inválido"),
    personType: z.string().min(1, requiredMessage),

    // Campos para pessoa física
    cpf: z
      .string()
      .regex(CPF_REGEX, "CPF deve estar no formato 000.000.000-00")
      .optional(),
    fullName: z
      .string()
      .min(2, "Nome deve ter pelo menos 2 caracteres")
      .optional(),

    // Campos para pessoa jurídica
    companyName: z
      .string()
      .min(2, "Razão social deve ter pelo menos 2 caracteres")
      .optional(),
    cnpj: z
      .string()
      .regex(CNPJ_REGEX, "CNPJ deve estar no formato 00.000.000/0000-00")
      .optional(),
    responsibleName: z
      .string()
      .min(2, "Nome do responsável deve ter pelo menos 2 caracteres")
      .optional(),
    responsibleCpf: z
      .string()
      .regex(CPF_REGEX, "CPF deve estar no formato 000.000.000-00")
      .optional(),

    phone: z
      .string()
      .min(1, requiredMessage)
      .regex(PHONE_REGEX, "Telefone deve estar no formato (00) 00000-0000"),
    cep: z
      .string()
      .min(1, requiredMessage)
      .regex(CEP_REGEX, "CEP deve estar no formato 00000-000"),
    city: z.string().min(1, requiredMessage),
    state: z.string().min(1, requiredMessage),
    address: z.string().min(1, requiredMessage),
    number: z.string().min(1, requiredMessage),
    plano: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.personType === "individual") {
        return data.cpf && data.fullName;
      } else if (data.personType === "business") {
        return (
          data.companyName &&
          data.cnpj &&
          data.responsibleName &&
          data.responsibleCpf
        );
      }
      return true;
    },
    {
      message: "Campos obrigatórios não preenchidos",
      path: ["personType"],
    }
  );

export const messagingFormSchema = z.object({
  emailContent: z
    .string()
    .min(1, requiredMessage)
    .min(10, "Mensagem deve ter pelo menos 10 caracteres")
    .max(400, "Mensagem não pode exceder 400 caracteres"),
});

export const paymentFormSchema = z
  .object({
    professional: z.string().min(1, requiredMessage),
    paymentMethods: z
      .array(z.string())
      .min(1, "Selecione pelo menos um método de pagamento"),
    fineEnabled: z.boolean(),
    finePercentage: z
      .number()
      .min(0, "Percentual deve ser maior ou igual a 0")
      .max(100, "Percentual não pode exceder 100%")
      .optional(),
    interestEnabled: z.boolean(),
    interestPercentage: z
      .number()
      .min(0, "Percentual deve ser maior ou igual a 0")
      .max(50, "Percentual não pode exceder 50%")
      .optional(),
    maxInstallments: z.string().optional(),
    dueDate: z.string().optional(),
    reminderEnabled: z.boolean().optional(),
    paymentNotificationEnabled: z.boolean().optional(),
    autoSecondCopyEnabled: z.boolean().optional(),
    overdueNotificationEnabled: z.boolean().optional(),
  })
  .refine(
    (data) => {
      if (
        data.fineEnabled &&
        (data.finePercentage === undefined || data.finePercentage === null)
      ) {
        return false;
      }
      return true;
    },
    {
      message: "Percentual da multa é obrigatório quando multa está habilitada",
      path: ["finePercentage"],
    }
  )
  .refine(
    (data) => {
      if (
        data.interestEnabled &&
        (data.interestPercentage === undefined ||
          data.interestPercentage === null)
      ) {
        return false;
      }
      return true;
    },
    {
      message: "Percentual do juros é obrigatório quando juros está habilitado",
      path: ["interestPercentage"],
    }
  );

export const wizardSchema = z.object({
  step1: accountFormSchema,
  messaging: messagingFormSchema,
  step3: paymentFormSchema,
});

export type AccountFormData = z.infer<typeof accountFormSchema>;
export type MessagingFormData = z.infer<typeof messagingFormSchema>;
export type PaymentFormData = z.infer<typeof paymentFormSchema>;
export type WizardFormData = z.infer<typeof wizardSchema>;

export const validateAccountForm = (data: unknown) => {
  return accountFormSchema.safeParse(data);
};

export const validateMessagingForm = (data: unknown) => {
  return messagingFormSchema.safeParse(data);
};

export const validatePaymentForm = (data: unknown) => {
  return paymentFormSchema.safeParse(data);
};

export const validateWizardForm = (data: unknown) => {
  return wizardSchema.safeParse(data);
};

export const validateAccountFormData = (
  data: any
): { isValid: boolean; errors: Record<string, string> } => {
  const result = accountFormSchema.safeParse(data);

  if (result.success) {
    return { isValid: true, errors: {} };
  }

  const errors: Record<string, string> = {};
  result.error.errors.forEach((error) => {
    if (error.path.length > 0) {
      errors[error.path[0] as string] = error.message;
    }
  });

  return { isValid: false, errors };
};

export const validateMessagingFormData = (
  data: any
): { isValid: boolean; errors: Record<string, string> } => {
  const result = messagingFormSchema.safeParse(data);

  if (result.success) {
    return { isValid: true, errors: {} };
  }

  const errors: Record<string, string> = {};
  result.error.errors.forEach((error) => {
    if (error.path.length > 0) {
      errors[error.path[0] as string] = error.message;
    }
  });

  return { isValid: false, errors };
};

export const validatePaymentFormData = (
  data: any
): { isValid: boolean; errors: Record<string, string> } => {
  const result = paymentFormSchema.safeParse(data);

  if (result.success) {
    return { isValid: true, errors: {} };
  }

  const errors: Record<string, string> = {};
  result.error.errors.forEach((error) => {
    if (error.path.length > 0) {
      errors[error.path[0] as string] = error.message;
    }
  });

  return { isValid: false, errors };
};
