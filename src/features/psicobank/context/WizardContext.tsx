import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
} from "react";
import type { WizardContextType } from "./WizardContext.types";
import type { WizardFormData, WizardStep, WizardState } from "../types";
import {
  validateAccountFormData,
  validateMessagingFormData,
  validatePaymentFormData,
} from "../schemas/validationSchemas";

const WizardContext = createContext<WizardContextType | undefined>(undefined);

type WizardAction =
  | { type: "SET_STEP"; payload: WizardStep }
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | {
      type: "UPDATE_STEP_DATA";
      payload: { step: keyof WizardFormData; data: any };
    }
  | {
      type: "SET_VALIDATION";
      payload: { isValid: boolean; errors: Record<string, string> };
    }
  | { type: "RESET_WIZARD" };

const initialState: WizardState = {
  currentStep: 1,
  formData: {
    step1: {
      professional: "João Silva",
      bank: "",
      accountType: "",
      agency: "",
      account: "",
      email: "",
      personType: "",
      phone: "",
      cep: "",
      city: "",
      state: "",
      address: "",
      number: "",
    },
    step2: {
      professional: "João Silva",
      channels: [],
      messageContent: `Olá {{nome_cliente}},

Esperamos que esteja tudo bem! 

Este é um lembrete sobre sua consulta agendada. O valor de {{valor_cobranca}} vence em {{data_vencimento}}.

Para facilitar o pagamento, você pode acessar o link: {{link_pagamento}}

Em caso de dúvidas, entre em contato conosco.

Atenciosamente,
{{nome_profissional}}`,
    },
    step3: {
      professional: "João Silva",
      paymentMethods: [],
      fineEnabled: false,
      interestEnabled: false,
      reminderEnabled: true,
      paymentNotificationEnabled: true,
      autoSecondCopyEnabled: false,
      overdueNotificationEnabled: false,
    },
  },
  isValid: false,
  errors: {},
};

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.payload };

    case "NEXT_STEP":
      return {
        ...state,
        currentStep: Math.min(3, state.currentStep + 1) as WizardStep,
      };

    case "PREVIOUS_STEP":
      return {
        ...state,
        currentStep: Math.max(1, state.currentStep - 1) as WizardStep,
      };

    case "UPDATE_STEP_DATA":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.payload.step]: {
            ...state.formData[action.payload.step],
            ...action.payload.data,
          },
        },
      };

    case "SET_VALIDATION":
      return {
        ...state,
        isValid: action.payload.isValid,
        errors: action.payload.errors,
      };

    case "RESET_WIZARD":
      return initialState;

    default:
      return state;
  }
}

interface WizardProviderProps {
  children: React.ReactNode;
}

export const WizardProvider: React.FC<WizardProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(wizardReducer, initialState);

  const goToStep = useCallback((step: WizardStep) => {
    dispatch({ type: "SET_STEP", payload: step });
  }, []);

  const nextStep = useCallback(() => {
    dispatch({ type: "NEXT_STEP" });
  }, []);

  const previousStep = useCallback(() => {
    dispatch({ type: "PREVIOUS_STEP" });
  }, []);

  const updateStepData = useCallback(
    <T extends keyof WizardFormData>(
      step: T,
      data: Partial<WizardFormData[T]>
    ) => {
      dispatch({ type: "UPDATE_STEP_DATA", payload: { step, data } });
    },
    []
  );

  const validateCurrentStep = useCallback((): boolean => {
    const currentData =
      state.formData[`step${state.currentStep}` as keyof WizardFormData];
    let validation;

    switch (state.currentStep) {
      case 1:
        validation = validateAccountFormData(currentData);
        break;
      case 2:
        validation = validateMessagingFormData(currentData);
        break;
      case 3:
        validation = validatePaymentFormData(currentData);
        break;
      default:
        validation = { isValid: true, errors: {} };
    }

    dispatch({
      type: "SET_VALIDATION",
      payload: validation,
    });

    return validation.isValid;
  }, [state.currentStep, state.formData]);

  const resetWizard = useCallback(() => {
    dispatch({ type: "RESET_WIZARD" });
  }, []);

  const getStepStatus = useCallback(
    (step: WizardStep): "completed" | "current" | "pending" => {
      if (step < state.currentStep) return "completed";
      if (step === state.currentStep) return "current";
      return "pending";
    },
    [state.currentStep]
  );

  const canProceedToNextStep = useCallback((): boolean => {
    return validateCurrentStep();
  }, [validateCurrentStep]);

  const canGoToPreviousStep = useCallback((): boolean => {
    return state.currentStep > 1;
  }, [state.currentStep]);

  const isLastStep = useCallback((): boolean => {
    return state.currentStep === 3;
  }, [state.currentStep]);

  const isFirstStep = useCallback((): boolean => {
    return state.currentStep === 1;
  }, [state.currentStep]);

  const getAllFormData = useCallback(() => {
    return state.formData;
  }, [state.formData]);

  const contextValue: WizardContextType = {
    currentStep: state.currentStep,
    formData: state.formData,
    isValid: state.isValid,
    errors: state.errors,
    goToStep,
    nextStep,
    previousStep,
    updateStepData,
    validateCurrentStep,
    resetWizard,
    getStepStatus,
    canProceedToNextStep,
    canGoToPreviousStep,
    isLastStep,
    isFirstStep,
    getAllFormData,
  };

  return (
    <WizardContext.Provider value={contextValue}>
      {children}
    </WizardContext.Provider>
  );
};

export const useWizardContext = () => {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error("useWizardContext must be used within a WizardProvider");
  }
  return context;
};

export { WizardContext };
