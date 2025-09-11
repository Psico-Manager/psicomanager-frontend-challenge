import type { BaseComponentProps } from "../../../types/components";

export interface WizardModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}
