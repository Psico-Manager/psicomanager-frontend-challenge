import { useForm } from "react-hook-form";
import { usePsicoBankWizard } from "./usePsicoBankWizard";
import {
  AccountFormData,
  MessagingFormData,
  PaymentFormData,
  WizardFormData,
} from "../types";

type StepFormData = {
  1: Partial<AccountFormData>;
  messaging: Partial<MessagingFormData>;
  3: Partial<PaymentFormData>;
};

export const useWizardForm = <T extends 1 | 2 | 3>(step: T) => {
  const { formData, updateStepData, validateCurrentStep, errors } =
    usePsicoBankWizard();

  const stepKey = `step${step}` as keyof WizardFormData;
  const defaultValues = formData[stepKey] as StepFormData[T];

  const form = useForm<StepFormData[T]>({
    defaultValues,
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  const handleSubmit = (data: StepFormData[T]) => {
    updateStepData(stepKey, data);
  };

  const getFieldError = (fieldName: string): string | undefined => {
    return errors[fieldName];
  };

  const hasFieldError = (fieldName: string): boolean => {
    return !!errors[fieldName];
  };

  const validateField = async (fieldName: string) => {
    await form.trigger(fieldName as any);
    return validateCurrentStep();
  };

  return {
    form,
    register: form.register,
    control: form.control,
    watch: form.watch,
    setValue: form.setValue,
    getValues: form.getValues,
    handleSubmit: form.handleSubmit(handleSubmit),
    getFieldError,
    hasFieldError,
    validateField,
    validateForm: validateCurrentStep,
    resetForm: () => form.reset(defaultValues),
    isValid: form.formState.isValid,
    isDirty: form.formState.isDirty,
    isSubmitting: form.formState.isSubmitting,
  };
};
