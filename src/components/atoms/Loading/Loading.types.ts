import type { BaseComponentProps, SizeProps } from "../../../types/components";

export type LoadingSize = "small" | "medium" | "large";

export interface LoadingProps
  extends BaseComponentProps,
    SizeProps<LoadingSize> {
  color?: string;
  text?: string;
  overlay?: boolean;
}
