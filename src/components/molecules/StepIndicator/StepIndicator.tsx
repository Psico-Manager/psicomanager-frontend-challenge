import React from "react";
import styled from "styled-components";
import type {
  StepIndicatorProps,
  StepStatus,
  StepSize,
} from "./StepIndicator.types";
import { Icon } from "../../atoms/Icon";

const Container = styled.div<{ $size: StepSize }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  min-width: 80px;
  max-width: 114px;
  width: ${({ $size }) => ($size === "large" ? "114px" : "65px")};
`;

const CircleContainer = styled.div<{
  $status: StepStatus;
  $size: StepSize;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  width: ${({ $size }) => ($size === "large" ? "24px" : "20px")};
  height: ${({ $size }) => ($size === "large" ? "24px" : "20px")};

  background-color: ${({ theme, $status }) => {
    switch ($status) {
      case "completed":
        return theme.colors.primary20;
      case "current":
        return theme.colors.primary20;
      case "pending":
        return theme.colors.neutral10;
      default:
        return theme.colors.neutral10;
    }
  }};

  border: ${({ theme, $status, $size }) => {
    const width = $size === "large" ? "2px" : "1px";
    const color =
      $status === "completed" ? theme.colors.primary00 : "transparent";
    return `${width} solid ${color}`;
  }};

  border-radius: 50%;
`;

const InnerCircle = styled.div<{
  $status: StepStatus;
  $size: StepSize;
}>`
  width: ${({ $size }) => ($size === "large" ? "12px" : "10px")};
  height: ${({ $size }) => ($size === "large" ? "12px" : "10px")};

  background-color: ${({ theme, $status }) => {
    switch ($status) {
      case "current":
        return theme.colors.neutral10;
      case "pending":
        return theme.colors.primary20;
      default:
        return "transparent";
    }
  }};

  border-radius: 50%;
  display: ${({ $status }) => ($status === "completed" ? "none" : "block")};
`;

const Label = styled.span<{
  $status: StepStatus;
  $size: StepSize;
}>`
  font-family: ${({ theme, $status }) =>
    $status === "pending"
      ? theme.typography.body4Regular.fontFamily
      : theme.typography.body4Bold.fontFamily};
  font-size: ${({ theme }) => theme.typography.body4Bold.fontSize};
  font-weight: ${({ theme, $status }) =>
    $status === "pending"
      ? theme.typography.body4Regular.fontWeight
      : theme.typography.body4Bold.fontWeight};
  line-height: ${({ theme }) => theme.typography.body4Bold.lineHeight};

  color: ${({ theme, $status }) => {
    switch ($status) {
      case "completed":
        return theme.colors.primary00;
      case "current":
        return theme.colors.neutral90;
      case "pending":
        return theme.colors.neutral40;
      default:
        return theme.colors.neutral40;
    }
  }};

  text-align: center;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: ${({ $size }) => ($size === "large" ? "48px" : "32px")};
`;

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  status,
  label,
  stepNumber,
  size = "large",
  className,
  "data-testid": dataTestId,
}) => {
  const iconSize = size === "large" ? 16 : 12;

  return (
    <Container $size={size} className={className} data-testid={dataTestId}>
      <CircleContainer $status={status} $size={size}>
        {status === "completed" ? (
          <Icon name="check" size={iconSize} color="currentColor" />
        ) : (
          <InnerCircle $status={status} $size={size} />
        )}
      </CircleContainer>

      <Label $status={status} $size={size}>
        {label}
      </Label>
    </Container>
  );
};
