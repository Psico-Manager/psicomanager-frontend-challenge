"use client";
import React from "react";
import styled from "styled-components";
import Typography from "@/components/typography";
import { colorPalette } from "@/constants/color-palette";
import Checkbox from "@/components/checkbox";
import TextField from "@/components/text-field";

interface Step3Props {
  professionalName: string;
  step3Data: {
    enablePix: boolean;
    enableCredit: boolean;
    enableBoleto: boolean;
    chargeFine: boolean;
    finePercent: string;
    chargeDailyInterest: boolean;
  };
  setStep3Data: React.Dispatch<
    React.SetStateAction<{
      enablePix: boolean;
      enableCredit: boolean;
      enableBoleto: boolean;
      chargeFine: boolean;
      finePercent: string;
      chargeDailyInterest: boolean;
    }>
  >;
}

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TopFormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InfoSection = styled.div`
  background-color: ${colorPalette.feedback.information.light};
  border: 1px solid ${colorPalette.feedback.information.medium};
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
`;

const InfoText = styled.p`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: ${colorPalette.feedback.information.dark};
  margin: 0;
  line-height: 1.4;
`;

const Card = styled.div`
  background-color: ${colorPalette.neutral["00"]};
  border: none;
  border-radius: 0;
  padding: 0;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${colorPalette.neutral["20"]};
  margin: 16px 0;
`;

const Inline = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 24px;
`;

export default function Step3({
  professionalName,
  step3Data,
  setStep3Data,
}: Step3Props) {
  const {
    enablePix,
    enableCredit,
    enableBoleto,
    chargeFine,
    finePercent,
    chargeDailyInterest,
  } = step3Data;

  return (
    <Section>
      <TopFormSection>
        <TextField label="Profissional *" value={professionalName} disabled />
      </TopFormSection>

      <Typography
        text="Forma de pagamento da cobrança"
        fontSize={20}
        fontWeight={500}
      />

      <InfoSection>
        <InfoText>
          Escolha quais as opções de pagamento que estarão disponíveis para o
          seu cliente no link das mensagens de cobrança;
        </InfoText>
      </InfoSection>
      <Card>
        <Typography
          text="Disponibilizar meios de pagamento:"
          fontSize={14}
          fontWeight={500}
        />
        <CheckboxGroup>
          <Checkbox
            label="Pix"
            checked={enablePix}
            onChange={(checked) =>
              setStep3Data((prev) => ({ ...prev, enablePix: checked }))
            }
          />
          <Checkbox
            label="Cartão de crédito"
            checked={enableCredit}
            onChange={(checked) =>
              setStep3Data((prev) => ({ ...prev, enableCredit: checked }))
            }
          />
          <Checkbox
            label="Boleto Bancário"
            checked={enableBoleto}
            onChange={(checked) =>
              setStep3Data((prev) => ({ ...prev, enableBoleto: checked }))
            }
          />
        </CheckboxGroup>

        <Divider />

        <Typography
          text="Definir multas e juros para todos os boletos após o vencimento"
          fontSize={14}
          fontWeight={500}
        />

        <CheckboxGroup>
          <Checkbox
            label="Cobrar multa"
            checked={chargeFine}
            onChange={(checked) =>
              setStep3Data((prev) => ({ ...prev, chargeFine: checked }))
            }
          />

          <Inline>
            <TextField
              label="Valor da multa em %:"
              value={finePercent}
              onChange={(value) =>
                setStep3Data((prev) => ({ ...prev, finePercent: value }))
              }
              disabled={!chargeFine}
              placeholder="0,0"
            />
          </Inline>

          <Checkbox
            label="Cobrar juros por dia de atraso (valor 1% ao mês)"
            checked={chargeDailyInterest}
            onChange={(checked) =>
              setStep3Data((prev) => ({
                ...prev,
                chargeDailyInterest: checked,
              }))
            }
          />
        </CheckboxGroup>
      </Card>
    </Section>
  );
}
