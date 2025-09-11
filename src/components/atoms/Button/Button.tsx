import React from "react";
import styled, { css } from "styled-components";
import type { ButtonProps, ButtonVariant } from "./Button.types";

const getVariantStyles = (variant: ButtonVariant) => {
  const variants = {
    primary: css`
      background-color: ${({ theme }) => theme.colors.primary00};
      color: ${({ theme }) => theme.colors.primary10};
      border: none;

      &:hover:not(:disabled) {
        background-color: ${({ theme }) => theme.colors.primary30};
      }

      &:disabled {
        background-color: ${({ theme }) => theme.colors.neutral30};
        color: ${({ theme }) => theme.colors.neutral05};
      }
    `,
    secondary: css`
      background-color: ${({ theme }) => theme.colors.neutral00};
      color: ${({ theme }) => theme.colors.primary00};
      border: 1px solid ${({ theme }) => theme.colors.primary00};

      &:hover:not(:disabled) {
        background-color: ${({ theme }) => theme.colors.primary10};
      }

      &:disabled {
        background-color: ${({ theme }) => theme.colors.neutral05};
        color: ${({ theme }) => theme.colors.neutral30};
        border-color: ${({ theme }) => theme.colors.neutral30};
      }
    `,
    tertiary: css`
      background-color: ${({ theme }) => theme.colors.neutral00};
      color: ${({ theme }) => theme.colors.neutral60};
      border: 1px solid ${({ theme }) => theme.colors.neutral60};

      &:hover:not(:disabled) {
        color: ${({ theme }) => theme.colors.neutral90};
        border-color: ${({ theme }) => theme.colors.neutral90};
      }

      &:disabled {
        background-color: ${({ theme }) => theme.colors.neutral05};
        color: ${({ theme }) => theme.colors.neutral30};
        border-color: ${({ theme }) => theme.colors.neutral30};
      }
    `,
  };

  return variants[variant];
};

const StyledButton = styled.button.withConfig({
  shouldForwardProp: (prop) => !["$variant", "$hasIcon"].includes(prop),
})<{
  $variant: ButtonVariant;
  $hasIcon: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme, $hasIcon }) => ($hasIcon ? theme.spacing.sm : "0")};

  height: 32px;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.xl}`};
  border-radius: 8px;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};

  cursor: pointer;
  transition: all 0.2s ease-in-out;

  ${({ $variant }) => getVariantStyles($variant)};

  &:disabled {
    cursor: not-allowed;
  }

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary20};
    outline-offset: 2px;
  }
`;

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  icon,
  iconPosition = "left",
  children,
  onClick,
  type = "button",
  className,
  "data-testid": dataTestId,
  ...rest
}) => {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !loading && onClick) {
      onClick(event);
    }
  };

  // Filter out custom props to prevent DOM warnings
  const {
    icon: _icon,
    iconPosition: _iconPosition,
    variant: _variant,
    size: _size,
    loading: _loading,
    ...cleanProps
  } = rest;

  return (
    <StyledButton
      $variant={variant}
      $hasIcon={!!icon}
      disabled={disabled || loading}
      onClick={handleClick}
      type={type}
      className={className}
      data-testid={dataTestId}
      {...cleanProps}
    >
      {icon && iconPosition === "left" && (
        <span
          style={{
            display: "flex",
            alignItems: "center",
            width: "16px",
            height: "16px",
          }}
        >
          {icon}
        </span>
      )}

      {children}

      {icon && iconPosition === "right" && (
        <span
          style={{
            display: "flex",
            alignItems: "center",
            width: "16px",
            height: "16px",
          }}
        >
          {icon}
        </span>
      )}
    </StyledButton>
  );
};
