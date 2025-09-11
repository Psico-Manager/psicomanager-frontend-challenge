import React from "react";
import type { IconComponentProps } from "../Icon.types";

export const DropDownArrowMobileIcon: React.FC<IconComponentProps> = ({
  width = 8,
  height = 5,
  color = "currentColor",
  className,
  title,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 8 5"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    {title && <title>{title}</title>}
    <path
      d="M0.538289 0.5H7.46171C7.94067 0.5 8.18015 1.00993 7.84111 1.30878L4.38075 4.36125C4.17087 4.54625 3.82913 4.54625 3.61925 4.36125L0.158886 1.30878C-0.180154 1.00993 0.0593268 0.5 0.538289 0.5Z"
      fill={color}
    />
  </svg>
);
