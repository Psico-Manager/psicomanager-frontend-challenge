"use client";
import React from "react";
import styled from "styled-components";
import Typography from "@/components/typography";
import Select from "@/components/select";
import QuillEditor from "@/components/quill-editor";
import CustomButton from "@/components/custom-button";
import TextField from "@/components/text-field";
import { colorPalette } from "@/constants/color-palette";

interface Step2Props {
  professionalName: string;
  step2Data: {
    marcacaoDinamica: string;
    conteudoMensagem: string;
  };
  setStep2Data: React.Dispatch<
    React.SetStateAction<{
      marcacaoDinamica: string;
      conteudoMensagem: string;
    }>
  >;
  step2Errors: { [key: string]: string };
  onInsertMarcacao: () => void;
}

const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SectionTitle = styled.h3`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: ${colorPalette.neutral["80"]};
  margin: 0;
  padding-bottom: 8px;
`;

const InfoSection = styled.div`
  background-color: ${colorPalette.feedback.information.light};
  border-radius: 8px;
  padding: 10px;
  margin-bottom: 16px;
`;

const InfoText = styled.p`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: ${colorPalette.feedback.information.medium};
  margin: 0;
  line-height: 1.4;
`;

const MarcacaoRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 16px;
  width: 100%;
`;

const ErrorText = styled.span`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 12px;
  color: ${colorPalette.feedback.error.medium};
  margin-top: 4px;
  display: block;
`;

const PlusIcon = () => (
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 8.77783C16 9.45822 15.4488 10.009 14.7692 10.009H9.23077V15.5474C9.23077 16.2278 8.67962 16.7778 8 16.7778C7.32038 16.7778 6.76923 16.2278 6.76923 15.5474V10.009H1.23077C0.551154 10.009 0 9.45822 0 8.77783C0 8.09745 0.551154 7.54745 1.23077 7.54745H6.76923V2.00899C6.76923 1.3286 7.32038 0.777832 8 0.777832C8.67962 0.777832 9.23077 1.3286 9.23077 2.00899V7.54745H14.7692C15.45 7.54706 16 8.09706 16 8.77783Z"
      fill="#334094"
    />
  </svg>
);

export default function Step2({
  professionalName,
  step2Data,
  setStep2Data,
  step2Errors,
  onInsertMarcacao,
}: Step2Props) {
  const marcacaoOptions = [
    { value: "{{NOME_CLIENTE}}", label: "Nome do Cliente" },
    { value: "{{VALOR}}", label: "Valor da Sessão" },
    { value: "{{DATA}}", label: "Data da Sessão" },
    { value: "{{PROFISSIONAL}}", label: "Nome do Profissional" },
  ];

  return (
    <>
      <FormSection>
        <TextField label="Profissional *" value={professionalName} disabled />
      </FormSection>

      <FormSection>
        <SectionTitle>Enviar cobrança por e-mail:</SectionTitle>
        <InfoSection>
          <InfoText>
            Essa é a mensagem por e-mail que seus clientes irão receber. Clique
            no campo de texto para editar o conteúdo da mensagem e depois siga
            para o próximo passo.
          </InfoText>
        </InfoSection>

        <MarcacaoRow>
          <div style={{ flex: 1 }}>
            <Select
              label="Marcação dinâmica:"
              options={marcacaoOptions}
              value={step2Data.marcacaoDinamica}
              onChange={(value) =>
                setStep2Data((prev) => ({ ...prev, marcacaoDinamica: value }))
              }
              placeholder="--Selecione--"
            />
            {step2Errors.marcacaoDinamica && (
              <ErrorText>{step2Errors.marcacaoDinamica}</ErrorText>
            )}
          </div>

          <CustomButton
            type="secondary"
            text="Inserir"
            icon={<PlusIcon />}
            onClick={onInsertMarcacao}
            disabled={!step2Data.marcacaoDinamica}
          />
        </MarcacaoRow>

        <div>
          <Typography
            text="Conteúdo da mensagem:"
            fontSize={14}
            fontWeight={500}
          />
          <QuillEditor
            value={step2Data.conteudoMensagem}
            onChange={(value) =>
              setStep2Data((prev) => ({ ...prev, conteudoMensagem: value }))
            }
            placeholder="Digite sua mensagem personalizada aqui..."
          />
          {step2Errors.conteudoMensagem && (
            <ErrorText>{step2Errors.conteudoMensagem}</ErrorText>
          )}
        </div>
      </FormSection>
    </>
  );
}
