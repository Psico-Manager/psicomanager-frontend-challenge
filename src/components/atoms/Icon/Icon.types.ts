import type { BaseComponentProps, SizeProps } from "../../../types/components";

export type IconName =
  | "bars"
  | "bell"
  | "building"
  | "bullhorn"
  | "calendar"
  | "caret-down"
  | "caretDown"
  | "check"
  | "chevron-down"
  | "chevronDown"
  | "close"
  | "closeModal"
  | "dropDownArrow"
  | "file-lines"
  | "fileLines"
  | "gauge"
  | "gear"
  | "hamburgerMobile"
  | "money"
  | "plus"
  | "search"
  | "searchMobile"
  | "dropDownArrowMobile"
  | "users"
  | "video"
  | "checkToast"
  | "errorToast"
  | "checkProgressBar";

export type IconMap = {
  [key in IconName]: React.FC<IconComponentProps>;
};

export type IconSize = "small" | "medium" | "large" | "xlarge";

export interface IconComponentProps {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
  title?: string;
}

export interface IconProps extends BaseComponentProps, SizeProps<IconSize> {
  name: IconName;
  color?: string;
  title?: string;
}
