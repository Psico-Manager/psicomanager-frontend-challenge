import React from "react";
import styled from "styled-components";
import { FormFieldProps } from "./FormField.types";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  width: 100%;
`;

const LabelContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  height: 24px;
`;

const Label = styled.label<{ $error: boolean }>`
  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $error }) =>
    $error ? theme.colors.errorMedium : theme.colors.neutral90};

  display: flex;
  align-items: center;
`;

const RequiredAsterisk = styled.span`
  color: ${({ theme }) => theme.colors.errorMedium};
  margin-left: 2px;
`;

const FieldContainer = styled.div`
  width: 100%;
`;

const ErrorMessage = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.errorMedium};
`;

const HelpText = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.neutral60};
`;

export const FormField: React.FC<FormFieldProps> = ({
  label,
  required = false,
  error = false,
  errorMessage,
  helpText,
  children,
  className,
  "data-testid": dataTestId,
}) => {
  return (
    <Container className={className} data-testid={dataTestId}>
      {label && (
        <LabelContainer>
          <Label $error={error}>
            {label}
            {required && <RequiredAsterisk>*</RequiredAsterisk>}
          </Label>
        </LabelContainer>
      )}

      <FieldContainer>{children}</FieldContainer>

      {error && errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}

      {!error && helpText && <HelpText>{helpText}</HelpText>}
    </Container>
  );
};
