import { BaseComponentProps } from "../../../types/components";
import { IconName } from "../../atoms/Icon/Icon.types";

export interface SidebarItem {
  id: string;
  icon: IconName;
  label: string;
  active: boolean;
}

export interface MainLayoutProps extends BaseComponentProps {
  children?: React.ReactNode;
  onPsicoBankClick?: () => void;
  sidebarItems?: SidebarItem[];
  onSidebarItemClick?: (itemId: string) => void;
}
