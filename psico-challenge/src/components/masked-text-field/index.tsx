"use client";
import { colorPalette } from "@/constants/color-palette";
import styled from "styled-components";
import { useState, useRef } from "react";
import { formatCPF, formatTelefone, formatCEP } from "@/utils/masks";

interface MaskedTextFieldProps {
  label: string;
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  mask: "cpf" | "telefone" | "cep";
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
`;

const Label = styled.label<{ $disabled?: boolean; $error?: boolean }>`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => {
    if (props.$disabled) return colorPalette.neutral["40"];
    if (props.$error) return colorPalette.feedback.error.medium;
    return colorPalette.neutral["80"];
  }};
  transition: color 0.2s ease;
`;

const InputWrapper = styled.div<{
  $isActive: boolean;
  $isHovered: boolean;
  $disabled?: boolean;
  $error?: boolean;
}>`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 32px;
  border: 1px solid;
  border-radius: 4px;
  background-color: ${colorPalette.neutral["00"]};
  transition: all 0.2s ease;
  cursor: ${(props) => (props.$disabled ? "not-allowed" : "text")};
  opacity: 1;

  border-color: ${colorPalette.neutral["30"]};
  background-color: ${colorPalette.neutral["00"]};

  ${(props) =>
    props.$isHovered &&
    !props.$disabled &&
    !props.$isActive &&
    !props.$error &&
    `
    border-color: ${colorPalette.main.primary["20"]};
  `}

  ${(props) =>
    props.$isActive &&
    !props.$disabled &&
    !props.$error &&
    `
    border-color: ${colorPalette.main.primary["00"]};
    outline: 2px solid ${colorPalette.main.primary["10"]};
    outline-offset: 2px;
  `}

  ${(props) =>
    props.$disabled &&
    `
    border-color: ${colorPalette.neutral["20"]};
    background-color: ${colorPalette.neutral["05"]};
    cursor: not-allowed;
  `}

  ${(props) =>
    props.$error &&
    !props.$disabled &&
    `
    border-color: ${colorPalette.feedback.error.medium};
  `}

  ${(props) =>
    props.$error &&
    props.$isActive &&
    !props.$disabled &&
    `
    border-color: ${colorPalette.feedback.error.medium};
    outline: 2px solid ${colorPalette.feedback.error.light};
    outline-offset: 2px;
  `}
`;

const Input = styled.input<{ $disabled?: boolean }>`
  width: 100%;
  height: 100%;
  padding: 4px 16px;
  border: none;
  background: transparent;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: ${(props) => {
    if (props.$disabled) return colorPalette.neutral["40"];
    return colorPalette.neutral["90"];
  }};
  cursor: inherit;

  &::placeholder {
    color: ${colorPalette.neutral["50"]};
    font-style: italic;
  }

  &:focus {
    outline: none;
  }

  &:disabled {
    cursor: not-allowed;
  }
`;

const formatValue = (value: string, mask: "cpf" | "telefone" | "cep"): string => {
  switch (mask) {
    case "cpf":
      return formatCPF(value);
    case "telefone":
      return formatTelefone(value);
    case "cep":
      return formatCEP(value);
    default:
      return value;
  }
};

const getMaxLength = (mask: "cpf" | "telefone" | "cep"): number => {
  switch (mask) {
    case "cpf":
      return 14;
    case "telefone":
      return 15;
    case "cep":
      return 9;
    default:
      return 100;
  }
};

export default function MaskedTextField({
  label,
  value = "",
  placeholder = "Digite aqui",
  onChange,
  disabled = false,
  error,
  mask,
}: MaskedTextFieldProps) {
  const [internalValue, setInternalValue] = useState(formatValue(value, mask));
  const [isActive, setIsActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const formattedValue = formatValue(rawValue, mask);
    
    if (formattedValue.length <= getMaxLength(mask)) {
      setInternalValue(formattedValue);
      onChange?.(formattedValue);
    }
  };

  const handleFocus = () => {
    if (!disabled) {
      setIsActive(true);
    }
  };

  const handleBlur = () => {
    setIsActive(false);
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleWrapperClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <Container>
      <Label $disabled={disabled} $error={!!error}>
        {label}
      </Label>
      <InputWrapper
        $isActive={isActive}
        $isHovered={isHovered}
        $disabled={disabled}
        $error={!!error}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleWrapperClick}
      >
        <Input
          ref={inputRef}
          type="text"
          value={internalValue}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          $disabled={disabled}
          maxLength={getMaxLength(mask)}
        />
      </InputWrapper>
    </Container>
  );
}
