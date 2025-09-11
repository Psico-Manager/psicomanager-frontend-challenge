import type {
  BaseComponentProps,
  StateProps,
  VariantProps,
  SizeProps,
} from "../../../types/components";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";
export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps
  extends BaseComponentProps,
    StateProps,
    VariantProps<ButtonVariant>,
    SizeProps<ButtonSize> {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  onClick?: () => void;
}
