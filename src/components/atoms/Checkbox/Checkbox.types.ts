import type { BaseComponentProps, StateProps } from "../../../types/components";

export interface CheckboxProps extends BaseComponentProps, StateProps {
  checked?: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
  name?: string;
  value?: string;
}
