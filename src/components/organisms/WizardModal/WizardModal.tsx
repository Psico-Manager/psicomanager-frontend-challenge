import React, { useState } from "react";
import styled, { useTheme } from "styled-components";
import {
  WizardProvider,
  useWizardContext,
} from "../../../features/psicobank/context/WizardContext";
import { AccountForm } from "../../../features/psicobank/components/AccountForm";
import { MessagingForm } from "../../../features/psicobank/components/MessagingForm";
import { PaymentForm } from "../../../features/psicobank/components/PaymentForm";
import { ProgressBar } from "../../molecules/ProgressBar";
import { Icon } from "../../atoms/Icon";
import { Toast } from "../../molecules/Toast";
import type { WizardModalProps } from "./WizardModal.types";

// Layout Components - Fixed scroll issues
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto; /* Enable overlay scroll */
`;

const ModalContainer = styled.div`
  width: 620px;
  max-height: 90vh; /* Limit modal height */
  background: ${({ theme }) => theme.colors.neutral00};
  border-radius: 4px;
  box-shadow: ${({ theme }) => theme.shadows.blur32};
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 90vw;
    max-width: 336px;
    max-height: 95vh;
  }
`;

// Header Components
const ModalHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px;
  height: 88px;
  background: ${({ theme }) => theme.colors.neutral00};
  border-radius: 4px 4px 0 0;
  flex-shrink: 0; /* Prevent header from shrinking */

  @media (max-width: 768px) {
    padding: 16px;
    height: 56px;
  }
`;

const ModalTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.heading2.fontFamily};
  font-size: ${({ theme }) => theme.typography.heading2.fontSize};
  font-weight: ${({ theme }) => theme.typography.heading2.fontWeight};
  line-height: ${({ theme }) => theme.typography.heading2.lineHeight};
  color: ${({ theme }) => theme.colors.neutral90};
  margin: 0;
  flex: 1;
`;

const CloseButton = styled.button`
  width: 14px;
  height: 14px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    opacity: 0.7;
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary20};
    outline-offset: 2px;
  }
`;

// Content Components - Fixed overflow
const ModalContent = styled.main`
  padding: 0 24px;
  background: ${({ theme }) => theme.colors.neutral00};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  flex: 1;
  overflow-y: auto; /* Enable content scroll */
  min-height: 0; /* Important for flex container scrolling */

  @media (max-width: 768px) {
    padding: 0 16px;
    gap: 16px;
  }
`;

const WizardSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 572px;
  flex-shrink: 0; /* Prevent content from shrinking */

  @media (max-width: 768px) {
    width: 100%;
    max-width: 288px;
  }
`;

// Progress Section - Fixed alignment
const ProgressSection = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
`;

const InstructionHeading = styled.h3`
  font-family: ${({ theme }) => theme.typography.heading3.fontFamily};
  font-size: ${({ theme }) => theme.typography.heading3.fontSize};
  font-weight: ${({ theme }) => theme.typography.heading3.fontWeight};
  line-height: ${({ theme }) => theme.typography.heading3.lineHeight};
  color: ${({ theme }) => theme.colors.neutral90};
  margin: 0;
  text-align: left;
  width: 100%;

  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 24px;
  }
`;

const StepFormSection = styled.section`
  width: 100%;
  flex-shrink: 0;
`;

// Footer Components - Fixed positioning
const ModalFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  padding: 32px;
  gap: 16px;
  background: ${({ theme }) => theme.colors.neutral00};
  border-radius: 0 0 4px 4px;
  flex-shrink: 0; /* Prevent footer from shrinking */

  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;
  }
`;

// Button Components
const BaseButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 32px;
  gap: 10px;
  height: 32px;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  transition: all 0.2s ease-in-out;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary20};
    outline-offset: 2px;
  }

  @media (max-width: 768px) {
    padding: 2px 16px;
    height: 24px;
    font-size: 14px;
    line-height: 20px;
  }
`;

const CancelButton = styled(BaseButton)`
  width: 127px;
  background: ${({ theme }) => theme.colors.neutral00};
  border: 1px solid ${({ theme }) => theme.colors.neutral60};
  color: ${({ theme }) => theme.colors.neutral60};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.neutral05};
  }

  @media (max-width: 768px) {
    width: 87px;
  }
`;

const PrimaryButton = styled(BaseButton)`
  width: 124px;
  background: ${({ theme }) => theme.colors.primary00};
  color: ${({ theme }) => theme.colors.primary10};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primary30};
  }

  @media (max-width: 768px) {
    width: 84px;
  }
`;

// Wizard Content Component
const WizardContent: React.FC<{
  onClose?: () => void;
  onSuccess?: () => void;
}> = ({ onClose, onSuccess }) => {
  const {
    currentStep,
    getStepStatus,
    nextStep,
    previousStep,
    canProceedToNextStep,
    isLastStep,
    getAllFormData,
    resetWizard,
  } = useWizardContext();

  const [showErrorToast, setShowErrorToast] = useState(false);

  const steps = [
    {
      id: "step1",
      label: "Cadastrar uma conta",
      status: getStepStatus(1),
    },
    {
      id: "step2",
      label: "Canais de envio e Mensagem de cobrança",
      status: getStepStatus(2),
    },
    {
      id: "step3",
      label: "Forma de pagamento da cobrança",
      status: getStepStatus(3),
    },
  ];

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <AccountForm />;
      case 2:
        return <MessagingForm />;
      case 3:
        return <PaymentForm />;
      default:
        return <AccountForm />;
    }
  };

  const handleNext = () => {
    // Submit forms via React Hook Form
    if (currentStep === 1) {
      const form = document.getElementById("account-form") as HTMLFormElement;
      if (form) {
        form.requestSubmit();
      }
      return;
    }

    if (currentStep === 2) {
      const form = document.getElementById("messaging-form") as HTMLFormElement;
      if (form) {
        form.requestSubmit();
      }
      return;
    }

    // For other steps, use default wizard logic
    if (canProceedToNextStep()) {
      nextStep();
    } else {
      setShowErrorToast(true);
      setTimeout(() => setShowErrorToast(false), 3000);
    }
  };

  const handleComplete = () => {
    if (canProceedToNextStep()) {
      const allData = getAllFormData();
      console.log("Dados do Wizard:", allData);
      onSuccess?.();
    } else {
      setShowErrorToast(true);
      setTimeout(() => setShowErrorToast(false), 3000);
    }
  };

  const handleCancel = () => {
    resetWizard();
    onClose?.();
  };

  return (
    <>
      <WizardSection>
        <ProgressSection>
          <ProgressBar
            currentStep={currentStep}
            totalSteps={3}
            steps={steps}
            size="desktop"
          />
        </ProgressSection>

        <InstructionHeading>
          Preencha os itens a seguir para configurar o PsicoBank
        </InstructionHeading>

        <StepFormSection>{renderCurrentStep()}</StepFormSection>
      </WizardSection>

      <ModalFooter>
        <CancelButton onClick={handleCancel}>Cancelar</CancelButton>
        {isLastStep() ? (
          <PrimaryButton onClick={handleComplete}>Concluir</PrimaryButton>
        ) : (
          <PrimaryButton onClick={handleNext}>Próximo</PrimaryButton>
        )}
      </ModalFooter>

      {showErrorToast && (
        <Toast
          type="error"
          title="Atenção!"
          message="Preencha todos os campos obrigatórios antes de continuar."
          isVisible={showErrorToast}
          onClose={() => setShowErrorToast(false)}
        />
      )}
    </>
  );
};

// Main Modal Component
export const WizardModal: React.FC<WizardModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  className,
  id,
  "data-testid": dataTestId,
}) => {
  if (!isOpen) return null;

  const theme = useTheme();

  return (
    <ModalOverlay>
      <ModalContainer className={className} id={id} data-testid={dataTestId}>
        <ModalHeader>
          <ModalTitle>Ativar o PsicoBank</ModalTitle>
          <CloseButton onClick={onClose} aria-label="Fechar modal">
            <Icon name="closeModal" color={theme.colors.neutral60} />
          </CloseButton>
        </ModalHeader>

        <ModalContent>
          <WizardProvider>
            <WizardContent onClose={onClose} onSuccess={onSuccess} />
          </WizardProvider>
        </ModalContent>
      </ModalContainer>
    </ModalOverlay>
  );
};
