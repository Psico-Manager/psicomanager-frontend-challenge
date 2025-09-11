import { BaseComponentProps } from "../../../types/components";

export interface FormFieldProps extends BaseComponentProps {
  label?: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
  helpText?: string;
  children: React.ReactNode;
}
