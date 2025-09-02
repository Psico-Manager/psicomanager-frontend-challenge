"use client";
import { colorPalette } from "@/constants/color-palette";
import styled from "styled-components";

interface Step {
  label: string;
  status: "todo" | "in-progress" | "done";
}

interface ProgressBarProps {
  steps: Step[];
}

const Container = styled.div`
  width: 100%;
  height: 80px;
  padding: 0px 44px;
  position: relative;
  box-sizing: border-box;
`;

const StepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  height: 40px;
`;

const ProgressLine = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 4px;
  width: 100%;
  background-color: ${colorPalette.neutral[10]};
  z-index: 1;
`;

const ProgressLineFilled = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 4px;
  background-color: ${colorPalette.main.primary[20]};
  z-index: 2;
  transition: width 0.5s ease;
`;

const StepItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 3;
`;

const StepCircle = styled.div<{ status: Step["status"] }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${({ status }) =>
    status === "done"
      ? colorPalette.main.primary[20]
      : status === "in-progress"
      ? colorPalette.main.primary[20]
      : colorPalette.neutral[20]};
  display: flex;
  border: 2px solid transparent;
  border-color: ${({ status }) =>
    status === "done" ? colorPalette.main.primary["00"] : "transparent"};
  justify-content: center;
  align-items: center;
  font-weight: 600;
  color: white;
  z-index: 4;
`;

const CheckIcon = () => (
  <svg
    width="13"
    height="10"
    viewBox="0 0 13 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.8 1.65717C12.8 1.89111 12.7107 2.12517 12.5321 2.30345L5.21786 9.61774C5.04 9.79717 4.80571 9.88574 4.57143 9.88574C4.33714 9.88574 4.10343 9.79645 3.92514 9.61788L0.268 5.96074C0.0894286 5.78288 0 5.5486 0 5.31431C0 4.79202 0.427143 4.40002 0.914286 4.40002C1.14823 4.40002 1.38229 4.48931 1.56057 4.66788L4.57143 7.68002L11.24 1.01145C11.4171 0.83231 11.6514 0.742882 11.8857 0.742882C12.3743 0.742882 12.8 1.13431 12.8 1.65717Z"
      fill="#334094"
    />
  </svg>
);

const CustomElipse = styled.div<{ status: Step["status"] }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${({ status }) =>
    status === "in-progress"
      ? colorPalette.neutral[10]
      : colorPalette.main.primary[20]};
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
`;

const StepLabel = styled.div<{ status: Step["status"] }>`
  position: absolute;
  top: 100%;
  margin-top: 4px;
  font-size: 12px;
  font-weight: ${({ status }) =>
    status === "in-progress" || status === "done" ? "700" : 400};
  color: ${({ status }) =>
    status === "done"
      ? colorPalette.main.primary["00"]
      : status === "in-progress"
      ? colorPalette.neutral[90]
      : colorPalette.neutral[40]};
  text-align: center;
  line-height: 1.4;
  min-width: 114px;
  max-width: 120px;
  white-space: normal;
  word-wrap: break-word;
`;

export default function ProgressBar({ steps }: ProgressBarProps) {
  const getFilledWidth = (steps: Step[]) => {
    const total = steps.length;
    const currentIndex = steps.findIndex((s) => s.status === "in-progress");

    if (currentIndex === -1) {
      return steps.every((s) => s.status === "done") ? "100%" : "0%";
    }

    const percent = (currentIndex / (total - 1)) * 100;
    const offset = 10;
    const filled = Math.min(percent + offset, 100);

    return `${filled}%`;
  };

  return (
    <Container>
      <StepsContainer>
        <ProgressLine />
        <ProgressLineFilled style={{ width: getFilledWidth(steps) }} />

        {steps.map((step, index) => (
          <StepItem key={index}>
            <StepCircle status={step.status}>
              {step.status === "done" ? (
                <CheckIcon />
              ) : (
                <CustomElipse status={step.status} />
              )}
            </StepCircle>
            <StepLabel status={step.status}>{step.label}</StepLabel>
          </StepItem>
        ))}
      </StepsContainer>
    </Container>
  );
}
