interface BaseComponentProps {
  className?: string;
  "data-testid"?: string;
}

export type StepStatus = "completed" | "current" | "pending";
export type StepSize = "large" | "small";

export interface StepIndicatorProps extends BaseComponentProps {
  status: StepStatus;
  label: string;
  stepNumber?: number;
  size?: StepSize;
}
