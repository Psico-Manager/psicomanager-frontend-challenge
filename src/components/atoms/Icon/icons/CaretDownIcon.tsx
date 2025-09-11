import React from "react";
import type { IconComponentProps } from "../Icon.types";

export const CaretDownIcon: React.FC<IconComponentProps> = ({
  width = 12,
  height = 12,
  color = "currentColor",
  className,
  title = "Caret Down",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M6 8L2 4H10L6 8Z" fill={color} />
    </svg>
  );
};
