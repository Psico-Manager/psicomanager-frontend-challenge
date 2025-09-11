import type {
  BaseComponentProps,
  StateProps,
  VariantProps,
} from "../../../types/components";

export type TextFieldVariant = "outlined" | "filled" | "standard";
export type InputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url";

export interface TextFieldProps
  extends BaseComponentProps,
    StateProps,
    VariantProps<TextFieldVariant> {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  id?: string;
  type?: InputType;
  error?: string;
  helperText?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  min?: string | number;
  max?: string | number;
  step?: string | number;
  mask?: string;
  autoComplete?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
}
