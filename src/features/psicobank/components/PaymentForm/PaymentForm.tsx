import React from "react";
import styled from "styled-components";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { PaymentFormProps } from "./PaymentForm.types";
import { Checkbox } from "../../../../components/atoms/Checkbox";
import { TextField } from "../../../../components/atoms/TextField";
import { usePsicoBankWizard } from "../../hooks/usePsicoBankWizard";
import {
  paymentFormSchema,
  type PaymentFormData,
} from "../../schemas/validationSchemas";
import { ProfessionalField } from "../shared/ProfessionalField/ProfessionalField";

// Container principal seguindo padrão das outras forms
const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1px 0px;
  gap: 20px;

  width: 572px;
  height: 524px;

  flex: none;
  order: 2;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: auto;
    gap: 16px;
  }
`;

// Título da seção
const SectionTitle = styled.h3`
  width: 572px;
  height: 20px;

  font-family: ${({ theme }) => theme.typography.heading3.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.heading3.fontWeight};
  font-size: ${({ theme }) => theme.typography.heading3.fontSize};
  line-height: 26px;
  color: ${({ theme }) => theme.colors.neutral80};

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  margin: 20px 0;

  @media (max-width: 480px) {
    width: 288px;
    height: auto;
    font-size: 18px;
    line-height: 24px;
  }
`;

// Banner informativo
const InfoBanner = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 10px;
  gap: 10px;

  width: 572px;
  height: 60px;

  background: ${({ theme }) => theme.colors.informationLight};
  border-radius: 4px;

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;

  margin-bottom: 20px;

  @media (max-width: 480px) {
    width: 288px;
    height: 100px;
  }
`;

const InfoText = styled.p`
  width: 552px;
  height: 40px;

  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};

  display: flex;
  align-items: center;
  text-align: justify;

  color: ${({ theme }) => theme.colors.informationMedium};
  margin: 0;

  flex: none;
  order: 0;
  flex-grow: 1;

  @media (max-width: 480px) {
    width: 268px;
    height: 80px;
  }
`;

// Label para seções
const SectionLabel = styled.label`
  width: 572px;
  height: 20px;

  font-family: ${({ theme }) => theme.typography.body1Bold.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body1Bold.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Bold.fontSize};
  line-height: 24px;

  color: ${({ theme }) => theme.colors.neutral80};

  flex: none;
  order: 2;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 20px;
  }
`;

// Container para checkboxes de métodos de pagamento
const PaymentMethodsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0px;

  width: 572px;

  flex: none;
  order: 3;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
  }
`;

// Container individual para cada checkbox
const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 16px;

  width: 572px;
  height: 24px;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 24px;
  }
`;

// Linha divisória
const Divider = styled.div`
  width: 572px;
  height: 0px;

  border: 1px solid ${({ theme }) => theme.colors.neutral30};

  flex: none;
  order: 6;
  align-self: stretch;
  flex-grow: 0;

  margin: 20px 0;
  @media (max-width: 480px) {
    width: 288px;
    height: 0px;
  }
`;

// Label para multas e juros
const FinesLabel = styled.label`
  width: 572px;
  height: 25px;

  font-family: ${({ theme }) => theme.typography.body1Bold.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body1Bold.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Bold.fontSize};
  line-height: 24px;

  color: ${({ theme }) => theme.colors.neutral80};

  flex: none;
  order: 7;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 48px;
  }
`;

// Container para multas e juros
const FinesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 16px;

  width: 572px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 8;
  align-self: stretch;
  flex-grow: 0;

  margin: 20px 0;
  @media (max-width: 480px) {
    width: 288px;
    min-height: 60px;
    height: auto;
  }
`;

// Container para checkbox de multa
const FineCheckboxContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 16px;

  width: 100%;
  height: 24px;

  flex: none;
  order: 0;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 100%;
    height: 24px;
  }
`;

// Container para campo de porcentagem
const PercentageFieldContainer = styled.div`
  width: 240px;
  height: 60px;

  flex: none;
  order: 1;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 240px;
    height: 60px;
  }
`;

// Container para checkbox de notificações (height 48px no mobile)
const NotificationCheckboxContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 16px;

  width: 572px;
  height: 24px;

  flex: none;
  order: 9;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 48px;
  }
`;

// Container de erro
const ErrorContainer = styled.div`
  margin-top: 4px;
`;

const ErrorMessage = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.errorMedium};
`;

// Opções de métodos de pagamento
const paymentMethodOptions = [
  { value: "pix", label: "Pix" },
  { value: "credit_card", label: "Cartão de crédito" },
  { value: "bank_slip", label: "Boleto Bancário" },
];

export const PaymentForm: React.FC<PaymentFormProps> = () => {
  const { formData, updateStepData } = usePsicoBankWizard();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      ...formData.step3,
      professional: "João Silva",
      paymentMethods: formData.step3?.paymentMethods || ["pix"],
      fineEnabled: formData.step3?.fineEnabled || false,
      finePercentage: formData.step3?.finePercentage,
      interestEnabled: formData.step3?.interestEnabled || false,
      interestPercentage: formData.step3?.interestPercentage,
    },
    mode: "onSubmit",
    reValidateMode: "onBlur",
  });

  const fineEnabled = watch("fineEnabled");
  const interestEnabled = watch("interestEnabled");

  // Atualizar dados em tempo real
  React.useEffect(() => {
    const subscription = watch((value) => {
      updateStepData("step3", value as PaymentFormData);
    });
    return () => subscription.unsubscribe();
  }, [watch, updateStepData]);

  const onSubmit = (data: PaymentFormData) => {
    updateStepData("step3", data);
    console.log("Payment form data:", data);
  };

  return (
    <FormContainer>
      <form onSubmit={handleSubmit(onSubmit)} id="payment-form">
        <ProfessionalField control={control} errors={errors} />

        <SectionTitle>Forma de pagamento da cobrança</SectionTitle>

        <InfoBanner>
          <InfoText>
            Escolha quais as opções de pagamento que estarão disponíveis para o
            seu cliente no link das mensagens de cobrança.
          </InfoText>
        </InfoBanner>

        <SectionLabel>Disponibilizar meios de pagamento: *</SectionLabel>

        <PaymentMethodsContainer>
          {paymentMethodOptions.map((option) => (
            <CheckboxContainer key={option.value}>
              <Controller
                name="paymentMethods"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    label={option.label}
                    checked={field.value?.includes(option.value) || false}
                    onChange={(checked) => {
                      const currentMethods = field.value || [];
                      if (checked) {
                        field.onChange([...currentMethods, option.value]);
                      } else {
                        field.onChange(
                          currentMethods.filter(
                            (method: string) => method !== option.value
                          )
                        );
                      }
                    }}
                  />
                )}
              />
            </CheckboxContainer>
          ))}
        </PaymentMethodsContainer>

        {errors.paymentMethods && (
          <ErrorContainer>
            <ErrorMessage>{errors.paymentMethods.message}</ErrorMessage>
          </ErrorContainer>
        )}

        <Divider />

        <FinesLabel>
          Definir multas e juros para todos os boletos após o vencimento
        </FinesLabel>

        <FinesContainer>
          <FineCheckboxContainer>
            <Controller
              name="fineEnabled"
              control={control}
              render={({ field }) => (
                <Checkbox
                  label="Cobrar multa"
                  checked={field.value || false}
                  onChange={field.onChange}
                />
              )}
            />
          </FineCheckboxContainer>

          {fineEnabled && (
            <PercentageFieldContainer>
              <Controller
                name="finePercentage"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Valor da multa em %:"
                    type="number"
                    placeholder="0,0"
                    min="0"
                    max="100"
                    step="0.1"
                    value={field.value?.toString() || ""}
                    onChange={(val) => {
                      const num = parseFloat(val) || 0;
                      field.onChange(num);
                    }}
                    error={errors.finePercentage?.message}
                  />
                )}
              />
            </PercentageFieldContainer>
          )}
        </FinesContainer>

        <NotificationCheckboxContainer>
          <Controller
            name="interestEnabled"
            control={control}
            render={({ field }) => (
              <Checkbox
                label="Cobrar juros por dia de atraso (valor 1% ao mês)"
                checked={field.value || false}
                onChange={field.onChange}
              />
            )}
          />
        </NotificationCheckboxContainer>

        {interestEnabled && (
          <PercentageFieldContainer>
            <Controller
              name="interestPercentage"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Valor do juros em %:"
                  type="number"
                  placeholder="0,0"
                  min="0"
                  max="50"
                  step="0.1"
                  value={field.value?.toString() || ""}
                  onChange={(val) => {
                    const num = parseFloat(val) || 0;
                    field.onChange(num);
                  }}
                  error={errors.interestPercentage?.message}
                />
              )}
            />
          </PercentageFieldContainer>
        )}
      </form>
    </FormContainer>
  );
};
