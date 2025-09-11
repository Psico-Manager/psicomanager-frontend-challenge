import React from "react";
import styled from "styled-components";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { AccountFormProps } from "./AccountForm.types";
import { Dropdown } from "../../../../components/atoms/Dropdown";
import { TextField } from "../../../../components/atoms/TextField";
import { usePsicoBankWizard } from "../../hooks/usePsicoBankWizard";
import {
  accountFormSchema,
  type AccountFormData,
} from "../../schemas/validationSchemas";

const WarningContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  width: 100%;
  background-color: ${({ theme }) => theme.colors.warningLight};
  padding: 10px;
  margin-top: 10px;
  margin-bottom: 20px;
  gap: 10px;
  border-radius: ${({ theme }) => theme.spacing.xs};
`;

const WarningTitle = styled.p`
  font-family: ${({ theme }) => theme.typography.body2Bold.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body2Bold.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Bold.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Bold.lineHeight};
  color: ${({ theme }) => theme.colors.warningDark};
  margin: 0;
  text-align: justify;
`;

const WarningList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const WarningListItem = styled.li`
  position: relative;
  padding-left: ${({ theme }) => theme.spacing.md};
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.warningDark};
  text-align: justify;

  &:before {
    content: "•";
    position: absolute;
    left: 0;
    color: ${({ theme }) => theme.colors.warningDark};
    font-weight: bold;
  }
`;

const FormRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 0px;
  margin: 20px 0;
  gap: ${({ theme }) => theme.spacing.lg};

  width: 572px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    height: auto;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const FormField = styled.div<{ $width?: string }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;

  width: ${({ $width }) => $width || "276px"};
  min-height: 60px;

  flex: none;
  order: 0;
  flex-grow: 1;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

const FullWidthField = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 4px;

  width: 100%;
  min-height: 60px;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

const TripleRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 0px;
  gap: ${({ theme }) => theme.spacing.lg};

  width: 572px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    height: auto;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const TripleField = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 4px;

  width: 177.33px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 0;
  flex-grow: 1;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

const AddressRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 0px;
  gap: 4px;

  width: 572px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 7;
  align-self: stretch;
  flex-grow: 0;

  margin: 20px 0;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    height: auto;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const AddressField = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 4px;

  width: 298px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 0;
  flex-grow: 1;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const NumberField = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 4px;

  width: 254px;
  min-height: 60px;
  height: auto;

  flex: none;
  order: 1;
  flex-grow: 0;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const AccountForm: React.FC<AccountFormProps> = () => {
  const { formData, updateStepData, nextStep } = usePsicoBankWizard();
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountFormSchema),
    defaultValues: {
      ...formData.step1,
      professional: "João Silva",
    },
    mode: "onSubmit",
    reValidateMode: "onBlur",
  });

  const personType = watch("personType");

  // Atualizar dados em tempo real
  React.useEffect(() => {
    const subscription = watch((value) => {
      updateStepData("step1", value as AccountFormData);
    });
    return () => subscription.unsubscribe();
  }, [watch, updateStepData]);

  const onSubmit = (data: AccountFormData) => {
    updateStepData("step1", data);
    nextStep();
  };

  const bankOptions = [
    { value: "banco-do-brasil", label: "Banco do Brasil" },
    { value: "caixa-economica", label: "Caixa Econômica Federal" },
    { value: "bradesco", label: "Bradesco" },
    { value: "itau", label: "Itaú" },
    { value: "santander", label: "Santander" },
    { value: "nubank", label: "Nubank" },
    { value: "inter", label: "Inter" },
  ];

  const accountTypeOptions = [
    { value: "conta-corrente", label: "Conta Corrente" },
    { value: "conta-poupanca", label: "Conta Poupança" },
    { value: "conta-salario", label: "Conta Salário" },
  ];

  const personTypeOptions = [
    { value: "individual", label: "Pessoa Física" },
    { value: "business", label: "Pessoa Jurídica" },
  ];

  const stateOptions = [
    { value: "AC", label: "Acre" },
    { value: "AL", label: "Alagoas" },
    { value: "AP", label: "Amapá" },
    { value: "AM", label: "Amazonas" },
    { value: "BA", label: "Bahia" },
    { value: "CE", label: "Ceará" },
    { value: "DF", label: "Distrito Federal" },
    { value: "ES", label: "Espírito Santo" },
    { value: "GO", label: "Goiás" },
    { value: "MA", label: "Maranhão" },
    { value: "MT", label: "Mato Grosso" },
    { value: "MS", label: "Mato Grosso do Sul" },
    { value: "MG", label: "Minas Gerais" },
    { value: "PA", label: "Pará" },
    { value: "PB", label: "Paraíba" },
    { value: "PR", label: "Paraná" },
    { value: "PE", label: "Pernambuco" },
    { value: "PI", label: "Piauí" },
    { value: "RJ", label: "Rio de Janeiro" },
    { value: "RN", label: "Rio Grande do Norte" },
    { value: "RS", label: "Rio Grande do Sul" },
    { value: "RO", label: "Rondônia" },
    { value: "RR", label: "Roraima" },
    { value: "SC", label: "Santa Catarina" },
    { value: "SP", label: "São Paulo" },
    { value: "SE", label: "Sergipe" },
    { value: "TO", label: "Tocantins" },
  ];

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} id="account-form">
        <WarningContent>
          <WarningTitle>
            Atenção!!! Verifique atentamente a cada dado preenchido no cadastro
            de sua conta.
          </WarningTitle>
          <WarningList>
            <WarningListItem>
              Caso queira cadastrar uma conta de banco CNPJ, verifique se a sua
              conta corrente é CNPJ e preencha o CPF correto do responsável da
              conta.
            </WarningListItem>
            <WarningListItem>
              O preenchimento incorreto das informações pode trazer transtornos
              no momento da transferência do valor para essa conta corrente.
            </WarningListItem>
            <WarningListItem>
              Se possível preencha com calma para não ocorrer erros.
            </WarningListItem>
          </WarningList>
        </WarningContent>

        <Controller
          name="professional"
          control={control}
          render={({ field }) => (
            <Dropdown
              {...field}
              label="Profissional: "
              options={[{ value: "joao-silva", label: "João Silva" }]}
              value="joao-silva"
              disabled
              error={!!errors.professional}
              errorMessage={errors.professional?.message}
              required={true}
              width="100%"
            />
          )}
        />

        {/* Row 1: Banco + Tipo de Conta */}
        <FormRow>
          <FormField>
            <Controller
              name="bank"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="Banco: "
                  options={bankOptions}
                  placeholder="Selecione"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  error={!!errors.bank}
                  errorMessage={errors.bank?.message}
                  required={true}
                />
              )}
            />
          </FormField>

          <FormField>
            <Controller
              name="accountType"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="Tipo de Conta: "
                  options={accountTypeOptions}
                  placeholder="Selecione"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  error={!!errors.accountType}
                  errorMessage={errors.accountType?.message}
                  required={true}
                />
              )}
            />
          </FormField>
        </FormRow>

        {/* Row 2: Agência + Conta + Email */}
        <TripleRow>
          <TripleField>
            <Controller
              name="agency"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Agência: "
                  placeholder="Digite aqui"
                  error={errors.agency?.message}
                  required
                />
              )}
            />
          </TripleField>

          <TripleField>
            <Controller
              name="account"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Conta com dígito: "
                  placeholder="Digite aqui"
                  error={errors.account?.message}
                  required={true}
                />
              )}
            />
          </TripleField>

          <TripleField>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="E-mail: "
                  type="email"
                  placeholder="Digite aqui"
                  error={errors.email?.message}
                  required={true}
                />
              )}
            />
          </TripleField>
        </TripleRow>

        {/* Row 3: Tipo de Pessoa + Telefone */}
        <FormRow>
          <FormField>
            <Controller
              name="personType"
              control={control}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  label="Tipo de Pessoa: "
                  options={personTypeOptions}
                  placeholder="Selecione"
                  error={!!errors.personType}
                  errorMessage={errors.personType?.message}
                  required={true}
                />
              )}
            />
          </FormField>

          <FormField>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Telefone: "
                  mask="phone"
                  placeholder="(00) 00000-0000"
                  error={errors.phone?.message}
                  required={true}
                />
              )}
            />
          </FormField>
        </FormRow>

        {/* Conditional Fields - Pessoa Física */}
        {personType === "individual" && (
          <>
            <FormRow>
              <FormField>
                <Controller
                  name="cpf"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="CPF: "
                      mask="cpf"
                      placeholder="000.000.000-00"
                      error={errors.cpf?.message}
                      required={true}
                    />
                  )}
                />
              </FormField>

              <FormField>
                <Controller
                  name="fullName"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Nome Completo: "
                      placeholder="Digite aqui"
                      error={errors.fullName?.message}
                      required={true}
                    />
                  )}
                />
              </FormField>
            </FormRow>
          </>
        )}

        {/* Conditional Fields - Pessoa Jurídica */}
        {personType === "business" && (
          <>
            <FormRow>
              <FormField>
                <Controller
                  name="companyName"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Razão Social: "
                      required={true}
                      placeholder="Digite aqui"
                      error={!!errors.companyName?.message}
                      errorMessage={errors.companyName?.message}
                    />
                  )}
                />
              </FormField>

              <FormField>
                <Controller
                  name="cnpj"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="CNPJ: "
                      mask="cnpj"
                      placeholder="00.000.000/0000-00"
                      error={errors.cnpj?.message}
                      required={true}
                    />
                  )}
                />
              </FormField>
            </FormRow>

            <FormRow>
              <FormField>
                <Controller
                  name="responsibleName"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Nome do Responsável: "
                      placeholder="Digite aqui"
                      error={errors.responsibleName?.message}
                      required={true}
                    />
                  )}
                />
              </FormField>

              <FormField>
                <Controller
                  name="responsibleCpf"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="CPF do Responsável: "
                      mask="cpf"
                      placeholder="000.000.000-00"
                      error={errors.responsibleCpf?.message}
                      required={true}
                    />
                  )}
                />
              </FormField>
            </FormRow>
          </>
        )}

        {/* Row 4: CEP + Estado + Cidade */}
        <TripleRow>
          <TripleField>
            <Controller
              name="cep"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="CEP: "
                  mask="cep"
                  placeholder="00000-000"
                  error={errors.cep?.message}
                  required={true}
                />
              )}
            />
          </TripleField>

          <TripleField>
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  label="Estado: "
                  options={stateOptions}
                  placeholder="Selecione"
                  error={!!errors.state}
                  errorMessage={errors.state?.message}
                  required={true}
                />
              )}
            />
          </TripleField>

          <TripleField>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Cidade: "
                  placeholder="Digite aqui"
                  error={errors.city?.message}
                  required={true}
                />
              )}
            />
          </TripleField>
        </TripleRow>
        <AddressRow>
          <AddressField>
            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Endereço: "
                  placeholder="Digite aqui"
                  error={errors.address?.message}
                  required={true}
                />
              )}
            />
          </AddressField>

          <NumberField>
            <Controller
              name="number"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Número: "
                  placeholder="Digite aqui"
                  error={errors.number?.message}
                  required={true}
                />
              )}
            />
          </NumberField>
        </AddressRow>
      </form>
    </>
  );
};
