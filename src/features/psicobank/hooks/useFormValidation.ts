import { useCallback } from "react";
import { usePsicoBankWizard } from "./usePsicoBankWizard";

export const useFormValidation = () => {
  const { validateCurrentStep, errors, isValid } = usePsicoBankWizard();

  const validateField = useCallback(
    (fieldName: string, value: any): string | null => {
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "Este campo é obrigatório";
      }

      switch (fieldName) {
        case "cpf":
          if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value)) {
            return "CPF inválido";
          }
          break;

        case "cnpj":
          if (!/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(value)) {
            return "CNPJ inválido";
          }
          break;

        case "cep":
          if (!/^\d{5}-\d{3}$/.test(value)) {
            return "CEP inválido";
          }
          break;

        case "phone":
          if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(value)) {
            return "Telefone inválido";
          }
          break;
      }

      return null;
    },
    []
  );

  const getFieldError = useCallback(
    (fieldName: string): string | undefined => {
      return errors[fieldName];
    },
    [errors]
  );

  const hasFieldError = useCallback(
    (fieldName: string): boolean => {
      return !!errors[fieldName];
    },
    [errors]
  );

  return {
    validateField,
    validateCurrentStep,
    getFieldError,
    hasFieldError,
    isValid,
    errors,
  };
};
