import React from "react";

export const ChevronDownIcon: React.FC<{ size: number; color: string }> = ({
  size,
  color,
}) => (
  <svg width={size} height={size} viewBox="0 0 14 8" fill="none">
    <path 
      d="M0.942005 0.5H13.058C13.8962 0.5 14.3153 1.39238 13.7219 1.91536L7.66631 7.25719C7.29901 7.58094 6.70098 7.58094 6.33369 7.25719L0.278051 1.91536C-0.31527 1.39238 0.103822 0.5 0.942005 0.5Z" 
      fill={color}
    />
  </svg>
);
