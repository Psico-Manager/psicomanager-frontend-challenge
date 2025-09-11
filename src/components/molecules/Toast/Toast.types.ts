import type { BaseComponentProps } from "../../../types/components";

export type ToastType = "success" | "error" | "warning" | "information";
export type ToastVariant = "notification" | "flag";

export interface ToastProps extends BaseComponentProps {
  type?: ToastType;
  title: string;
  message?: string;
  isVisible?: boolean;
  duration?: number;
  onClose?: () => void;
}
