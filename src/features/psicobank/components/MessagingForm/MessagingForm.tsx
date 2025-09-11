import React, { useState, useRef, useCallback } from "react";
import styled from "styled-components";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import type { MessagingFormProps } from "./MessagingForm.types";
import { Dropdown } from "../../../../components/atoms/Dropdown";
import { Button } from "../../../../components/atoms/Button";
import { Icon } from "../../../../components/atoms/Icon";
import { usePsicoBankWizard } from "../../hooks/usePsicoBankWizard";
import {
  messagingFormSchema,
  type MessagingFormData,
} from "../../schemas/validationSchemas";
import { ProfessionalField } from "../shared/ProfessionalField/ProfessionalField";

// Container principal seguindo padrão do AccountForm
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
  padding: ${({ theme }) => theme.spacing.sm};
  gap: ${({ theme }) => theme.spacing.sm};

  width: 572px;
  height: 60px;

  background: ${({ theme }) => theme.colors.informationLight};
  border-radius: 4px;

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;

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

// Container do Quill customizado - Fixed warnings
const QuillContainer = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  isolation: isolate;

  width: 572px;
  height: 148px;

  background: ${({ theme }) => theme.colors.neutral00};
  border: 1px solid ${({ theme }) => theme.colors.neutral30};
  border-radius: 6px;

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;

  /* ReactQuill styles with warning suppressions */
  .ql-toolbar {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 8px;
    gap: 8px;
    width: 100%;
    height: 44px;
    border: none;
    border-bottom: 1px solid #e9ecef;
    border-radius: 6px 6px 0 0;
  }

  .ql-container {
    width: 100%;
    height: 104px;
    overflow-y: auto;
    border: none;
    border-radius: 0 0 6px 6px;
  }

  .ql-editor {
    padding: 12px 16px 16px;
    font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
    font-style: normal;
    font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
    font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
    line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};
    color: ${({ theme }) => theme.colors.neutral70};
    min-height: 76px;
    max-height: 150px;
    overflow-y: auto;
  }

  .ql-editor p {
    margin: 0;
    padding: 4px 0px 0px;
  }

  /* Remove outline padrão do Quill */
  .ql-container.ql-snow,
  .ql-toolbar.ql-snow {
    border: none;
  }

  .ql-editor.ql-blank::before {
    font-style: normal;
    color: ${({ theme }) => theme.colors.neutral60};
  }

  /* Suppress mutation observer warnings */
  .ql-editor *[data-reactroot] {
    display: contents;
  }

  @media (max-width: 480px) {
    width: 262px;
    height: 256px;

    .ql-toolbar {
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
      width: 100%;
      height: 80px;
    }

    .ql-container {
      width: 100%;
      height: 176px;
    }

    .ql-editor {
      min-height: 148px;
    }
  }
`;

// Custom ReactQuill wrapper to avoid findDOMNode warnings
const QuillWrapper = React.forwardRef<ReactQuill, any>((props, ref) => {
  return <ReactQuill ref={ref} {...props} preserveWhitespace={false} />;
});

QuillWrapper.displayName = "QuillWrapper";

// Resto dos styled components...
const DropdownRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  padding: 0px;
  gap: 20px;

  width: 572px;
  height: 60px;

  flex: none;
  order: 2;
  align-self: stretch;
  flex-grow: 0;

  margin: 20px 0;
  @media (max-width: 480px) {
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    width: 288px;
    height: 112px;
    gap: 20px;
  }
`;

const DropdownContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  gap: 8px;

  width: 419px;
  min-height: 60px;

  flex: none;
  order: 0;
  flex-grow: 1;

  @media (max-width: 480px) {
    width: 288px;
    min-height: 60px;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  width: 133px;
  height: 60px;
  margin: 0;
  justify-content: flex-end;
  align-items: flex-end;
  position: relative;
  z-index: 2;

  flex: none;
  order: 1;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 133px;
    height: 32px;
    order: 1;
    flex-grow: 0;
    align-items: flex-start;
  }
`;

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px;
  gap: 10px;

  width: 572px;
  height: 196px;

  flex: none;
  order: 3;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 248px;
  }
`;

const EditorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;

  width: 572px;
  height: 196px;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 288px;
    height: 176px;
  }
`;

const ContentLabel = styled.label`
  width: 179px;
  height: 24px;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  display: flex;
  align-items: center;

  color: ${({ theme }) => theme.colors.neutral90};
  margin-bottom: 4px;

  flex: none;
  order: 0;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 179px;
    height: 24px;
  }
`;

const CharacterCount = styled.div`
  width: 458px;
  height: 20px;
  margin-top: 4px;

  font-family: ${({ theme }) => theme.typography.body4Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body4Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body4Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body4Regular.lineHeight};
  color: ${({ theme }) => theme.colors.neutral60};

  flex: none;
  order: 2;
  align-self: stretch;
  flex-grow: 0;

  @media (max-width: 480px) {
    width: 273px;
    height: 20px;
  }
`;

// Opções dinâmicas
const dynamicContentOptions = [
  { value: "{{NOME_CLIENTE}}", label: "Nome do Cliente" },
  { value: "{{DATA_SESSAO}}", label: "Data da Sessão" },
  { value: "{{VALOR_SESSAO}}", label: "Valor da Sessão" },
  { value: "{{LINK_PAGAMENTO}}", label: "Link de Pagamento" },
  { value: "{{NOME_PROFISSIONAL}}", label: "Nome do Profissional" },
];

const defaultMessage = `Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões.
Obrigado!`;

export const MessagingForm: React.FC<MessagingFormProps> = () => {
  const { formData, updateStepData, nextStep } = usePsicoBankWizard();
  const [selectedDynamic, setSelectedDynamic] = useState<string>("");
  const quillRef = useRef<ReactQuill>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<MessagingFormData>({
    resolver: zodResolver(messagingFormSchema),
    defaultValues: {
      ...formData.step2,
      emailContent: formData.step2?.emailContent || defaultMessage,
    },
    mode: "onSubmit",
    reValidateMode: "onBlur",
  });

  const emailContent = watch("emailContent") || defaultMessage;

  // Atualizar dados em tempo real
  React.useEffect(() => {
    const subscription = watch((value) => {
      updateStepData("step2", value as MessagingFormData);
    });
    return () => subscription.unsubscribe();
  }, [watch, updateStepData]);

  const onSubmit = (data: MessagingFormData) => {
    updateStepData("step2", data);
    nextStep();
  };

  const handleInvalidSubmit = () => {
    // Erros já são exibidos automaticamente pelo React Hook Form
  };

  const insertDynamicContent = useCallback(() => {
    if (selectedDynamic && quillRef.current) {
      const quill = quillRef.current.getEditor();
      const range = quill.getSelection();
      const index = range ? range.index : quill.getLength();
      quill.insertText(index, ` ${selectedDynamic}`);

      // Atualizar o valor do formulário
      const newContent = quill.root.innerHTML;
      setValue("emailContent", newContent);

      setSelectedDynamic("");
    }
  }, [selectedDynamic, setValue]);

  const quillModules = {
    toolbar: [
      [{ header: [false] }],
      ["bold", "italic"],
      [{ align: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
    ],
  };

  // Calcular caracteres sem HTML
  const characterCount = emailContent?.replace(/<[^>]*>/g, "").length || 0;

  return (
    <FormContainer>
      <form
        onSubmit={handleSubmit(onSubmit, handleInvalidSubmit)}
        id="messaging-form"
      >
        <ProfessionalField control={control} errors={errors} />
        <SectionTitle>Enviar cobrança por e-mail:</SectionTitle>

        <InfoBanner>
          <InfoText>
            Esse é a mensagem por e-mail que seus clientes irão receber. Clique
            no campo de texto para editar o conteúdo da mensagem e depois siga
            para o próximo passo.
          </InfoText>
        </InfoBanner>

        <DropdownRow>
          <DropdownContainer>
            <Dropdown
              label="Marcação dinâmica:"
              options={dynamicContentOptions}
              value={selectedDynamic}
              placeholder="-- Selecione --"
              onChange={setSelectedDynamic}
              error={!!errors.dynamicContent}
              errorMessage={errors.dynamicContent?.message}
            />
          </DropdownContainer>

          <ButtonContainer>
            <Button
              variant="secondary"
              onClick={insertDynamicContent}
              disabled={!selectedDynamic}
              icon={<Icon name="plus" size="medium" color={"currentColor"} />}
              iconPosition="left"
            >
              Inserir
            </Button>
          </ButtonContainer>
        </DropdownRow>

        <EditorContainer>
          <EditorWrapper>
            <ContentLabel>Conteúdo da mensagem:</ContentLabel>
            <Controller
              name="emailContent"
              control={control}
              render={({ field }) => (
                <QuillContainer>
                  <QuillWrapper
                    ref={quillRef}
                    value={field.value || defaultMessage}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    modules={quillModules}
                    theme="snow"
                    placeholder="Digite sua mensagem..."
                  />
                </QuillContainer>
              )}
            />
            <CharacterCount>{characterCount} de 400 caracteres</CharacterCount>
          </EditorWrapper>
        </EditorContainer>
      </form>
    </FormContainer>
  );
};
