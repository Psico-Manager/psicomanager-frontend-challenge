import { useState, useCallback } from "react";
import { inputMasks } from "../../../utils/inputMasks";

export type MaskType = "cpf" | "cnpj" | "phone" | "cep" | "currency";

export interface UseInputMaskReturn {
  value: string;
  displayValue: string;
  onChange: (newValue: string) => void;
  onClear: () => void;
  isValid: boolean;
  error?: string;
}

export const useInputMask = (
  maskType: MaskType,
  initialValue: string = "",
  required: boolean = false
): UseInputMaskReturn => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string>();

  const validateValue = useCallback((val: string): boolean => {
    if (!val && required) {
      setError("Campo obrigatório");
      return false;
    }

    if (!val) {
      setError(undefined);
      return true;
    }

    const isValidFormat = inputMasks.isValidFormat(maskType, val);
    if (!isValidFormat) {
      setError(`Formato inválido para ${maskType}`);
      return false;
    }

    if (maskType === "cpf" && !inputMasks.validateCPF(val)) {
      setError("CPF inválido");
      return false;
    }

    if (maskType === "cnpj" && !inputMasks.validateCNPJ(val)) {
      setError("CNPJ inválido");
      return false;
    }

    setError(undefined);
    return true;
  }, [maskType, required]);

  const onChange = useCallback((newValue: string) => {
    const maskedValue = inputMasks.applyMask(maskType, newValue);
    setValue(maskedValue);
    validateValue(maskedValue);
  }, [maskType, validateValue]);

  const onClear = useCallback(() => {
    setValue("");
    setError(undefined);
  }, []);

  const displayValue = inputMasks.applyMask(maskType, value);
  const isValid = validateValue(value);

  return {
    value,
    displayValue,
    onChange,
    onClear,
    isValid,
    error,
  };
};

