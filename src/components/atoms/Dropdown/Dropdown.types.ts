import type { BaseComponentProps, StateProps } from "../../../types/components";

export interface DropdownOption {
  value: string;
  label: string;
}

export type DropdownSize = "small" | "medium" | "large" | "full";

export interface DropdownProps extends BaseComponentProps, StateProps {
  label?: string;
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  errorMessage?: string;
  onChange?: (value: string) => void;
  onSelect?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  name?: string;
  size?: DropdownSize;
  width?: string;
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
}
