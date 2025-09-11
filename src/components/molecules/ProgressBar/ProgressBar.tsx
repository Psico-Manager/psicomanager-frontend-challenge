import React from "react";
import styled from "styled-components";
import type { ProgressBarProps, ProgressBarSize } from "./ProgressBar.types";
import { StepIndicator } from "../StepIndicator";

const getBarWidth = (size: ProgressBarSize) => {
  switch (size) {
    case "desktop":
      return "572px"; // Adjusted for modal width
    case "tablet":
      return "480px";
    case "mobile":
      return "288px";
    default:
      return "572px";
  }
};

const getStepSize = (size: ProgressBarSize) => {
  switch (size) {
    case "desktop":
    case "tablet":
      return "large";
    case "mobile":
      return "small";
    default:
      return "large";
  }
};

const Container = styled.div<{ $size: ProgressBarSize }>`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};

  width: ${({ $size }) => getBarWidth($size)};
  min-height: 80px;
  position: relative;

  @media (max-width: 768px) {
    width: 288px;
  }

  @media (max-width: 480px) {
    width: 262px;
  }
`;

const BarContainer = styled.div<{ $size: ProgressBarSize }>`
  position: absolute;
  top: ${({ $size }) => ($size === "mobile" ? "10px" : "12px")};
  left: ${({ $size }) => ($size === "mobile" ? "32px" : "57px")};
  right: ${({ $size }) => ($size === "mobile" ? "32px" : "57px")};

  height: 4px;
  background-color: ${({ theme }) => theme.colors.neutral10};
  border-radius: 2px;
  z-index: 0;

  @media (max-width: 768px) {
    left: 32px;
    right: 32px;
    top: 10px;
  }
`;

const ProgressFill = styled.div<{ $progress: number }>`
  height: 100%;
  width: ${({ $progress }) => $progress}%;
  background-color: ${({ theme }) => theme.colors.primary20};
  border-radius: 2px;
  transition: width 0.3s ease-in-out;
`;

const StepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  position: relative;
  z-index: 1;
`;

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  steps,
  size = "desktop",
  className,
  "data-testid": dataTestId,
}) => {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
  const stepSize = getStepSize(size);

  return (
    <Container $size={size} className={className} data-testid={dataTestId}>
      <BarContainer $size={size}>
        <ProgressFill
          $progress={Math.max(0, Math.min(100, progressPercentage))}
        />
      </BarContainer>

      <StepsContainer>
        {steps.map((step, index) => (
          <StepIndicator
            key={step.id}
            status={step.status}
            label={step.label}
            stepNumber={index + 1}
            size={stepSize}
          />
        ))}
      </StepsContainer>
    </Container>
  );
};
