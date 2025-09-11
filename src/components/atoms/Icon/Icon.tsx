import React from "react";
import type { IconProps } from "./Icon.types";
import { BarsIcon } from "./icons/BarsIcon";
import { BellIcon } from "./icons/BellIcon";
import { BellMobileIcon } from "./icons/BellMobileIcon";
import { BuildingIcon } from "./icons/BuildingIcon";
import { BullhornIcon } from "./icons/BullhornIcon";
import { CalendarIcon } from "./icons/CalendarIcon";
import { CaretDownIcon } from "./icons/CaretDownIcon";
import { CheckIcon } from "./icons/CheckIcon";
import { ChevronDownIcon } from "./icons/ChevronDownIcon";
import { CloseIcon } from "./icons/CloseIcon";
import { DropDownArrowIcon } from "./icons/DropDownArrowIcon";
import { FileLinesIcon } from "./icons/FileLinesIcon";
import { GaugeIcon } from "./icons/GaugeIcon";
import { GearIcon } from "./icons/GearIcon";
import { HamburgerMobileIcon } from "./icons/HamburgerMobileIcon";
import { MoneyIcon } from "./icons/MoneyIcon";
import { PlusIcon } from "./icons/PlusIcon";
import { SearchIcon } from "./icons/SearchIcon";
import { UsersIcon } from "./icons/UsersIcon";
import { VideoIcon } from "./icons/VideoIcon";
import { SearchMobileIcon } from "./icons/SearchMobileIcon";
import { DropDownArrowMobileIcon } from "./icons/DropDownArrowMobileIcon";
import { CloseModalIcon } from "./icons/CloseModalIcon";
import { CheckToastIcon } from "./icons/CheckToastIcon";
import { ErrorToastIcon } from "./icons/ErrorToastIcon";

const iconMap = {
  bars: BarsIcon,
  bell: BellIcon,
  bellMobile: BellMobileIcon,
  building: BuildingIcon,
  bullhorn: BullhornIcon,
  calendar: CalendarIcon,
  "caret-down": CaretDownIcon,
  caretDown: CaretDownIcon,
  check: CheckIcon,
  "chevron-down": ChevronDownIcon,
  chevronDown: ChevronDownIcon,
  close: CloseIcon,
  CloseModal: CloseModalIcon,
  dropDownArrow: DropDownArrowIcon,
  "file-lines": FileLinesIcon,
  fileLines: FileLinesIcon,
  gauge: GaugeIcon,
  gear: GearIcon,
  hamburgerMobile: HamburgerMobileIcon,
  money: MoneyIcon,
  plus: PlusIcon,
  search: SearchIcon,
  searchMobile: SearchMobileIcon,
  dropDownArrowMobile: DropDownArrowMobileIcon,
  users: UsersIcon,
  video: VideoIcon,
  closeModal: CloseModalIcon,
  checkToast: CheckToastIcon,
  errorToast: ErrorToastIcon,
};

const iconSizes: Record<string, { width: number; height: number }> = {
  gauge: { width: 18, height: 15 },
  users: { width: 18, height: 15 },
  calendar: { width: 17, height: 18 },
  money: { width: 20, height: 18 },
  fileLines: { width: 16, height: 18 },
  bullhorn: { width: 18, height: 18 },
  gear: { width: 20, height: 18 },
  building: { width: 16, height: 18 },
  video: { width: 21, height: 15 },
  bell: { width: 20, height: 22 },
  search: { width: 16, height: 16 },
  chevronDown: { width: 14, height: 8 },
  caretDown: { width: 14, height: 8 },
  dropDownArrow: { width: 10, height: 6 },
  closeModal: { width: 14, height: 14 },
  hamburgerMobile: { width: 16, height: 15 },
  searchMobile: { width: 14, height: 15 },
  dropDownArrowMobile: { width: 8, height: 5 },
  bellMobile: { width: 20, height: 21 },
  default: { width: 20, height: 20 },
};

const sizeMap = {
  small: { width: 12, height: 12 },
  medium: { width: 16, height: 16 },
  large: { width: 20, height: 20 },
  xlarge: { width: 24, height: 24 },
} as const;

export const Icon: React.FC<IconProps> = ({
  name,
  size = "medium",
  color,
  className,
  title,
  ...props
}) => {
  const IconComponent = (iconMap as Record<string, any>)[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  const specificSize = iconSizes[name] || iconSizes.default;

  let width = specificSize.width;
  let height = specificSize.height;
  let numericSize: number | undefined = undefined;

  if (typeof size === "number") {
    numericSize = size;
    width = size;
    height = size;
  } else {
    const overrideSize = sizeMap[size as keyof typeof sizeMap];
    if (overrideSize) {
      width = overrideSize.width;
      height = overrideSize.height;
      numericSize = overrideSize.width;
    }
  }

  const iconColor = color || "currentColor";
  return (
    <IconComponent
      width={width}
      height={height}
      size={numericSize ?? width}
      color={iconColor}
      className={className}
      title={title}
      {...props}
    />
  );
};
