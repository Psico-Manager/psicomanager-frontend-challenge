import React, { useState, useEffect, forwardRef } from "react";
import styled, { css } from "styled-components";
import type { TextFieldProps } from "./TextField.types";
import { inputMasks } from "../../../utils/inputMasks";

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

const Label = styled.label.withConfig({
  shouldForwardProp: (prop) => !["$disabled", "$error"].includes(prop),
})<{ $disabled: boolean; $error: boolean }>`
  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $disabled, $error }) => {
    if ($error) return theme.colors.errorMedium;
    if ($disabled) return theme.colors.neutral60;
    return theme.colors.neutral90;
  }};

  display: flex;
  align-items: center;
`;

const RequiredAsterisk = styled.span`
  color: ${({ theme }) => theme.colors.errorMedium};
  margin-left: 2px;
`;

const getInputStyles = (error: boolean, disabled: boolean) => {
  if (disabled) {
    return css`
      background-color: ${({ theme }) => theme.colors.neutral10};
      border-color: ${({ theme }) => theme.colors.neutral30};
      cursor: not-allowed;
    `;
  }

  if (error) {
    return css`
      background-color: ${({ theme }) => theme.colors.neutral00};
      border-color: ${({ theme }) => theme.colors.errorMedium};
    `;
  }

  return css`
    background-color: ${({ theme }) => theme.colors.neutral00};
    border-color: ${({ theme }) => theme.colors.neutral30};

    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.neutral90};
    }

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary00};
      outline: 2px solid ${({ theme }) => theme.colors.primary20};
      outline-offset: 1px;
    }
  `;
};

const StyledInput = styled.input.withConfig({
  shouldForwardProp: (prop) => !["$error", "$disabled"].includes(prop),
})<{
  $error: boolean;
  $disabled: boolean;
}>`
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};

  border: 1px solid;
  border-radius: 4px;
  transition: all 0.2s ease-in-out;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $disabled }) =>
    $disabled ? theme.colors.neutral60 : theme.colors.neutral90};

  &::placeholder {
    color: ${({ theme, $error }) =>
      $error ? theme.colors.errorMedium : theme.colors.neutral60};
  }

  ${({ $error, $disabled }) => getInputStyles($error, $disabled)};
`;

const ErrorMessage = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.errorMedium};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      placeholder,
      value,
      defaultValue,
      disabled = false,
      error,
      helperText,
      required = false,
      type = "text",
      mask,
      maxLength,
      onChange,
      onFocus,
      onBlur,
      name,
      id,
      className,
      "data-testid": dataTestId,
      ...rest
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(
      value || defaultValue || ""
    );

    useEffect(() => {
      if (value !== undefined) {
        setInternalValue(value);
      }
    }, [value]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      let inputValue = event.target.value;

      if (mask) {
        inputValue = inputMasks.applyMask(mask, inputValue);
      }

      setInternalValue(inputValue);
      onChange?.(inputValue);
    };

    const fieldId =
      id || `textfield-${name || label?.toLowerCase().replace(/\s+/g, "-")}`;
    const inputMaxLength = mask ? inputMasks.getMaxLength(mask) : maxLength;
    const inputMode =
      mask && inputMasks.getMaskFunction(mask) ? "numeric" : undefined;

    // Filter out custom props
    const {
      error: _error,
      helperText: _helperText,
      mask: _mask,
      ...cleanProps
    } = rest as any;

    const hasError = Boolean(error);

    return (
      <Container className={className} data-testid={dataTestId}>
        <LabelContainer>
          <Label htmlFor={fieldId} $disabled={disabled} $error={hasError}>
            {label}
            {required && !disabled && <RequiredAsterisk>*</RequiredAsterisk>}
          </Label>
        </LabelContainer>

        <StyledInput
          ref={ref}
          id={fieldId}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value !== undefined ? value : internalValue}
          disabled={disabled}
          maxLength={inputMaxLength}
          inputMode={inputMode}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          $error={hasError}
          $disabled={disabled}
          {...cleanProps}
        />

        {hasError && (error || helperText) && (
          <ErrorMessage>{error || helperText}</ErrorMessage>
        )}
      </Container>
    );
  }
);

TextField.displayName = "TextField";
