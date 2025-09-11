import React from "react";
import styled, { keyframes } from "styled-components";
import type { LoadingProps, LoadingSize } from "./Loading.types";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const getSizeStyles = (size: LoadingSize) => {
  const sizes = {
    small: { width: "16px", height: "16px", borderWidth: "2px" },
    medium: { width: "24px", height: "24px", borderWidth: "2px" },
    large: { width: "32px", height: "32px", borderWidth: "3px" },
  };
  return sizes[size];
};

const SpinnerContainer = styled.div<{ $size: LoadingSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const Spinner = styled.div<{ $size: LoadingSize; $color?: string }>`
  ${({ $size }) => {
    const { width, height, borderWidth } = getSizeStyles($size);
    return `
      width: ${width};
      height: ${height};
      border-radius: 50%;
      border: ${borderWidth} solid ${({ theme }) => theme.colors.neutral20};
      border-top: ${borderWidth} solid ${({ $color, theme }) =>
      $color || theme.colors.primary00};
      animation: ${spin} 1s linear infinite;
    `;
  }}
`;

const LoadingText = styled.span<{ $size: LoadingSize }>`
  margin-left: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-size: ${({ $size, theme }) =>
    $size === "small"
      ? theme.typography.body4Regular.fontSize
      : theme.typography.body2Regular.fontSize};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  color: ${({ theme }) => theme.colors.neutral70};
`;

export const Loading: React.FC<LoadingProps> = ({
  size = "medium",
  color,
  text,
  className,
  "data-testid": dataTestId,
}) => {
  return (
    <SpinnerContainer
      $size={size}
      className={className}
      data-testid={dataTestId}
    >
      <Spinner $size={size} $color={color} />
      {text && <LoadingText $size={size}>{text}</LoadingText>}
    </SpinnerContainer>
  );
};
