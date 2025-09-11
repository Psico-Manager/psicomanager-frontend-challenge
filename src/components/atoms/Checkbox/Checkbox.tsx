import React, { useState } from "react";
import styled from "styled-components";
import type { CheckboxProps } from "./Checkbox.types";
import { Icon } from "../Icon";
import { useTheme } from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const HiddenCheckbox = styled.input.attrs({ type: "checkbox" })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;

  &:focus + div {
    outline: 2px solid ${({ theme }) => theme.colors.primary20};
    outline-offset: 2px;
  }
`;

const StyledCheckbox = styled.div<{
  $checked: boolean;
  $disabled: boolean;
  $error: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 18px;
  height: 18px;

  background-color: ${({ theme, $checked, $disabled }) => {
    if ($disabled) return theme.colors.neutral10;
    return $checked ? theme.colors.primary00 : theme.colors.neutral00;
  }};

  border: 1px solid
    ${({ theme, $checked, $disabled, $error }) => {
      if ($error) return theme.colors.errorMedium;
      if ($disabled) return theme.colors.neutral30;
      if ($checked) return theme.colors.primary00;
      return theme.colors.neutral50;
    }};

  border-radius: ${({ $checked }) => ($checked ? "1px" : "2px")};

  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease-in-out;

  &:hover:not(:disabled) {
    ${({ $disabled, $checked, theme }) =>
      !$disabled &&
      !$checked &&
      `
      border-color: ${theme.colors.neutral70};
    `}
  }

  svg {
    opacity: ${({ $checked }) => ($checked ? 1 : 0)};
    transition: opacity 0.2s ease-in-out;
  }
`;

const Label = styled.label<{ $disabled: boolean; $error: boolean }>`
  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  color: ${({ theme, $disabled, $error }) => {
    if ($error) return theme.colors.errorMedium;
    if ($disabled) return theme.colors.neutral60;
    return theme.colors.neutral90;
  }};

  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  user-select: none;
  flex: 1;
`;

const ErrorMessage = styled.span`
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.errorMedium};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  defaultChecked = false,
  disabled = false,
  error = false,
  errorMessage,
  onChange,
  name,
  id,
  value,
  className,
  "data-testid": dataTestId,
  ...rest
}) => {
  const theme = useTheme();

  const [isChecked, setIsChecked] = useState(checked ?? defaultChecked);

  const finalChecked = checked !== undefined ? checked : isChecked;
  const iconColor = finalChecked ? theme.colors.neutral00 : "transparent";
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const newChecked = event.target.checked;

    if (checked === undefined) {
      setIsChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  const handleContainerClick = () => {
    if (disabled) return;

    const newChecked = !finalChecked;

    if (checked === undefined) {
      setIsChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  const fieldId =
    id || `checkbox-${name || label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <Container className={className} data-testid={dataTestId}>
      <CheckboxContainer>
        <div style={{ position: "relative" }}>
          <HiddenCheckbox
            id={fieldId}
            name={name}
            value={value}
            checked={finalChecked}
            disabled={disabled}
            onChange={handleChange}
            {...rest}
          />

          <StyledCheckbox
            $checked={finalChecked}
            $disabled={disabled}
            $error={error}
            onClick={handleContainerClick}
            role="checkbox"
            aria-checked={finalChecked}
            aria-labelledby={`${fieldId}-label`}
            tabIndex={disabled ? -1 : 0}
            onKeyDown={(e) => {
              if ((e.key === " " || e.key === "Enter") && !disabled) {
                e.preventDefault();
                handleContainerClick();
              }
            }}
          >
            <Icon name="check" size={12} color={iconColor} />
          </StyledCheckbox>
        </div>

        <Label
          id={`${fieldId}-label`}
          htmlFor={fieldId}
          $disabled={disabled}
          $error={error}
        >
          {label}
        </Label>
      </CheckboxContainer>

      {error && errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    </Container>
  );
};
