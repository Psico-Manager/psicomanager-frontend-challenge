import type { WizardFormData, WizardStep } from "../types";

export interface WizardContextType {
  currentStep: WizardStep;
  formData: WizardFormData;
  isValid: boolean;
  errors: Record<string, string>;
  goToStep: (step: WizardStep) => void;
  nextStep: () => void;
  previousStep: () => void;
  updateStepData: <T extends keyof WizardFormData>(
    step: T,
    data: Partial<WizardFormData[T]>
  ) => void;
  validateCurrentStep: () => boolean;
  resetWizard: () => void;
  getStepStatus: (step: WizardStep) => "completed" | "current" | "pending";
  canProceedToNextStep: () => boolean;
  canGoToPreviousStep: () => boolean;
  isLastStep: () => boolean;
  isFirstStep: () => boolean;
  getAllFormData: () => WizardFormData;
}
