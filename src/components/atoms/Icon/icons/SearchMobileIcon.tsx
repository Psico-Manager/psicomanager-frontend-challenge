import React from "react";
import type { IconComponentProps } from "../Icon.types";

export const SearchMobileIcon: React.FC<IconComponentProps> = ({
  width = 14,
  height = 15,
  color = "currentColor",
  className,
  title,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 14 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    {title && <title>{title}</title>}
    <path
      d="M13.6801 12.6325L10.407 9.35939C11.1513 8.25443 11.5186 6.87384 11.322 5.40274C10.9867 2.90051 8.93594 0.86421 6.43124 0.547104C2.70728 0.0758877 -0.424135 3.2073 0.0471092 6.93126C0.364298 9.43705 2.40087 11.4895 4.90338 11.8231C6.37448 12.0196 7.75534 11.6526 8.86003 10.9081L12.1331 14.1812C12.5602 14.6083 13.2528 14.6083 13.6799 14.1812C14.1067 13.7535 14.1067 13.059 13.6801 12.6325ZM2.16287 6.18751C2.16287 4.25758 3.73295 2.6875 5.66288 2.6875C7.59281 2.6875 9.16289 4.25758 9.16289 6.18751C9.16289 8.11744 7.59281 9.68752 5.66288 9.68752C3.73295 9.68752 2.16287 8.11798 2.16287 6.18751Z"
      fill={color}
    />
  </svg>
);
