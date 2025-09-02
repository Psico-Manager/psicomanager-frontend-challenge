"use client";
import React from "react";
import styled from "styled-components";
import Modal from "@/components/modal";
import Typography from "@/components/typography";
import CustomButton from "@/components/custom-button";
import ProgressBar from "@/components/progress-bar";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { colorPalette } from "@/constants/color-palette";
import { usePsicoBankData } from "@/hooks/usePsicoBankData";

interface PsicoBankModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-top: 0;
  width: 100%;
  height: auto;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid ${colorPalette.neutral["20"]};
`;

type ShowFlag = (
  type: "success" | "error",
  title: string,
  message: string
) => void;

interface PsicoBankModalWithFlagProps extends PsicoBankModalProps {
  showFlag?: ShowFlag;
}

const PsicoBankModal: React.FC<PsicoBankModalWithFlagProps> = ({
  isOpen,
  onClose,
  showFlag,
}) => {
  const {
    currentStep,
    step2Data,
    setStep2Data,
    step2Errors,
    step3Data,
    setStep3Data,
    form,
    watchedValues,
    handleNext,
    handlePrevious,
    handleInsertMarcacao,
    resetForm,
  } = usePsicoBankData(isOpen);

  const {
    formState: { isSubmitting },
  } = form;

  const getProgressSteps = () => {
    const steps = [
      {
        label: "Cadastrar uma conta",
        status:
          currentStep === 0
            ? ("in-progress" as const)
            : currentStep > 0
            ? ("done" as const)
            : ("todo" as const),
      },
      {
        label: "Canais de envio e Mensagem de cobrança",
        status:
          currentStep === 1
            ? ("in-progress" as const)
            : currentStep > 1
            ? ("done" as const)
            : ("todo" as const),
      },
      {
        label: "Forma de pagamento da cobrança",
        status:
          currentStep === 2
            ? ("in-progress" as const)
            : currentStep > 2
            ? ("done" as const)
            : ("todo" as const),
      },
    ];
    return steps;
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleNextClick = async () => {
    const result = await handleNext();

    if (result?.error) {
      showFlag?.(
        "error",
        "Atenção!",
        "Os campos obrigatórios não foram preenchidos"
      );
      return;
    }

    if (result?.completed) {
      handleClose();
      showFlag?.("success", "Sucesso!", "PsicoBank ativado!");
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <Step1 form={form} watchedValues={watchedValues} />;
      case 1:
        return (
          <Step2
            professionalName={watchedValues.nomeProfissional}
            step2Data={step2Data}
            setStep2Data={setStep2Data}
            step2Errors={step2Errors}
            onInsertMarcacao={handleInsertMarcacao}
          />
        );
      case 2:
        return (
          <Step3
            professionalName={watchedValues.nomeProfissional}
            step3Data={step3Data}
            setStep3Data={setStep3Data}
          />
        );
      default:
        return null;
    }
  };

  const getButtonText = () => {
    if (currentStep === 0) return "Próximo";
    if (currentStep === 1) return "Próximo";
    return "Concluir";
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <ModalContent>
        <Typography text="Ativar o PsicoBank" fontSize={24} fontWeight={500} />

        <ProgressBar steps={getProgressSteps()} />

        <Typography
          text="Preencha os itens a seguir para configurar o PsicoBank"
          fontSize={20}
          fontWeight={500}
        />
        {renderStepContent()}
        <ButtonContainer>
          <CustomButton
            type="tertiary"
            text={currentStep === 0 ? "Cancelar" : "Voltar"}
            onClick={currentStep === 0 ? handleClose : handlePrevious}
            disabled={isSubmitting}
          />

          <CustomButton
            type="primary"
            text={isSubmitting ? "Processando..." : getButtonText()}
            onClick={handleNextClick}
            disabled={isSubmitting}
          />
        </ButtonContainer>
      </ModalContent>
    </Modal>
  );
};

export default PsicoBankModal;
