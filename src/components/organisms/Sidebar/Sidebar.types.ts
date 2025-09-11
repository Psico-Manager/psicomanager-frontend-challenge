import type { BaseComponentProps } from "../../../types/components";
import type { IconName } from "../../atoms/Icon/Icon.types";

export interface SidebarItem {
  id: string;
  icon: IconName;
  label: string;
  active: boolean;
}

export interface SidebarProps extends BaseComponentProps {
  items: SidebarItem[];
  onItemClick?: (itemId: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}
