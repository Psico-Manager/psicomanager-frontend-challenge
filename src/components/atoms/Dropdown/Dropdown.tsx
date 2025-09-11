import React, { useState, useRef, useEffect, forwardRef } from "react";
import styled, { css } from "styled-components";
import type { DropdownProps, DropdownSize } from "./Dropdown.types";
import { DropdownList } from "../../molecules/DropdownList";
import { Icon } from "../Icon";

const getSizeStyles = (size: DropdownSize) => {
  const sizes = {
    small: css`
      max-width: 288px;
    `,
    medium: css`
      max-width: 400px;
    `,
    large: css`
      max-width: 572px;
    `,
    full: css`
      max-width: 100%;
    `,
  };
  return sizes[size];
};

const Container = styled.div<{ $size: DropdownSize; $width?: string }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  width: ${({ $width }) => $width || "100%"};
  position: relative;

  ${({ $size }) => getSizeStyles($size)}
`;

const LabelContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  height: 24px;
  margin-bottom: 4px;
`;

const Label = styled.label<{ $disabled: boolean; $error: boolean }>`
  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $disabled, $error }) => {
    if ($disabled) return theme.colors.neutral60;
    if ($error) return theme.colors.errorMedium;
    return theme.colors.neutral90;
  }};

  display: flex;
  align-items: center;
  text-align: center;
`;

const RequiredAsterisk = styled.span`
  color: ${({ theme }) => theme.colors.errorMedium};
  margin-left: 2px;
`;

const getDropdownStyles = (
  isOpen: boolean,
  error: boolean,
  disabled: boolean
) => {
  if (disabled) {
    return css`
      background-color: ${({ theme }) => theme.colors.neutral10};
      border-color: ${({ theme }) => theme.colors.neutral30};
    `;
  }

  if (error) {
    return css`
      background-color: ${({ theme }) => theme.colors.neutral00};
      border-color: ${({ theme }) => theme.colors.errorMedium};
    `;
  }

  if (isOpen) {
    return css`
      background-color: ${({ theme }) => theme.colors.neutral00};
      border-color: ${({ theme }) => theme.colors.primary00};
    `;
  }

  return css`
    background-color: ${({ theme }) => theme.colors.neutral00};
    border-color: ${({ theme }) => theme.colors.neutral30};

    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.neutral90};
    }
  `;
};

const DropdownContainer = styled.div<{
  $isOpen: boolean;
  $error: boolean;
  $disabled: boolean;
}>`
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  gap: ${({ theme }) => theme.spacing.lg};

  width: 100%;
  height: 32px;

  border: 1px solid;
  border-radius: 4px;
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease-in-out;

  ${({ $isOpen, $error, $disabled }) =>
    getDropdownStyles($isOpen, $error, $disabled)};

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.colors.primary20};
    outline-offset: 1px;
  }
`;

const SelectedValue = styled.span<{
  $hasValue: boolean;
  $disabled: boolean;
  $error: boolean;
}>`
  flex: 1;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $hasValue, $disabled, $error }) => {
    if ($disabled) return theme.colors.neutral60;
    if (!$hasValue && $error) return theme.colors.errorMedium;
    return $hasValue ? theme.colors.neutral90 : theme.colors.neutral60;
  }};

  display: flex;
  align-items: center;
  text-align: left;
`;

const IconContainer = styled.div<{ $isOpen: boolean; $disabled: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  transform-origin: center;
  transition: transform 0.2s ease-in-out;

  svg {
    width: 12px;
    height: 12px;
  }

  svg path {
    fill: ${({ theme, $disabled }) =>
      $disabled ? theme.colors.neutral60 : theme.colors.neutral60};
  }
`;

const ErrorMessage = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.errorMedium};
  display: block;
`;

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      label,
      placeholder = "-- Selecione --",
      options,
      value,
      defaultValue,
      disabled = false,
      error = false,
      errorMessage,
      required = false,
      onChange,
      onFocus,
      onBlur,
      name,
      size = "large",
      width,
      id,
      className,
      "data-testid": dataTestId,
      ...rest
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(
      value || defaultValue || ""
    );
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(
      (option) => option.value === selectedValue
    );
    const displayValue = selectedOption ? selectedOption.label : placeholder;

    const handleToggle = () => {
      if (disabled) return;

      if (!isOpen) {
        onFocus?.();
      }
      setIsOpen(!isOpen);
    };

    const handleSelect = (optionValue: string) => {
      setSelectedValue(optionValue);
      setIsOpen(false);
      onChange?.(optionValue);
      onBlur?.();
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        onBlur?.();
      }
    };

    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    useEffect(() => {
      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
          document.removeEventListener("mousedown", handleClickOutside);
      }
    }, [isOpen]);

    const fieldId =
      id || `dropdown-${name || label?.toLowerCase().replace(/\s+/g, "-")}`;

    return (
      <Container
        ref={containerRef}
        className={className}
        data-testid={dataTestId}
        $size={size}
        $width={width}
      >
        {label && (
          <LabelContainer>
            <Label htmlFor={fieldId} $disabled={disabled} $error={!!error}>
              {label}
              {required && <RequiredAsterisk>*</RequiredAsterisk>}
            </Label>
          </LabelContainer>
        )}

        <DropdownContainer
          $isOpen={isOpen}
          $error={!!error}
          $disabled={disabled}
          onClick={handleToggle}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          tabIndex={disabled ? -1 : 0}
        >
          <SelectedValue
            $hasValue={!!selectedOption}
            $disabled={disabled}
            $error={!!error}
          >
            {displayValue}
          </SelectedValue>

          <IconContainer $isOpen={isOpen} $disabled={disabled}>
            <Icon name="caretDown" size="small" />
          </IconContainer>
        </DropdownContainer>

        <DropdownList
          options={options}
          selectedValue={selectedValue}
          onSelect={handleSelect}
          isOpen={isOpen}
        />

        {error && errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
      </Container>
    );
  }
);

Dropdown.displayName = "Dropdown";
