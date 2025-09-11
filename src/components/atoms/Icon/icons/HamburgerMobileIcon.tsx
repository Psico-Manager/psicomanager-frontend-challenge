import React from "react";
import type { IconComponentProps } from "../Icon.types";

export const HamburgerMobileIcon: React.FC<IconComponentProps> = ({
  width = 16,
  height = 15,
  color = "currentColor",
  className,
  title,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 16 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label={title}
    {...props}
  >
    {title && <title>{title}</title>}
    <path
      d="M0.571429 3.07143H15.4286C15.7442 3.07143 16 2.81561 16 2.5V1.07143C16 0.755821 15.7442 0.5 15.4286 0.5H0.571429C0.255821 0.5 0 0.755821 0 1.07143V2.5C0 2.81561 0.255821 3.07143 0.571429 3.07143ZM0.571429 8.78572H15.4286C15.7442 8.78572 16 8.52989 16 8.21429V6.78571C16 6.47011 15.7442 6.21429 15.4286 6.21429H0.571429C0.255821 6.21429 0 6.47011 0 6.78571V8.21429C0 8.52989 0.255821 8.78572 0.571429 8.78572ZM0.571429 14.5H15.4286C15.7442 14.5 16 14.2442 16 13.9286V12.5C16 12.1844 15.7442 11.9286 15.4286 11.9286H0.571429C0.255821 11.9286 0 12.1844 0 12.5V13.9286C0 14.2442 0.255821 14.5 0.571429 14.5Z"
      fill={color}
    />
  </svg>
);
