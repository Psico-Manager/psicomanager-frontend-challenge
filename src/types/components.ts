export interface BaseComponentProps {
  className?: string;
  id?: string;
  "data-testid"?: string;
}

export interface VariantProps<T extends string> {
  variant?: T;
}

export interface SizeProps<T extends string> {
  size?: T;
}

export interface StateProps {
  disabled?: boolean;
  loading?: boolean;
}

export type ComponentVariant = "primary" | "secondary" | "tertiary";
export type ComponentSize = "small" | "medium" | "large";
export type ComponentState = "rest" | "hover" | "active" | "disabled" | "error";

