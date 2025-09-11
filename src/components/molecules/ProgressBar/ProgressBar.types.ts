interface BaseComponentProps {
  className?: string;
  "data-testid"?: string;
}

export interface ProgressStep {
  id: string;
  label: string;
  status: "completed" | "current" | "pending";
}

export type ProgressBarSize = "desktop" | "tablet" | "mobile";

export interface ProgressBarProps extends BaseComponentProps {
  currentStep: number;
  totalSteps: number;
  steps: ProgressStep[];
  size?: ProgressBarSize;
}
