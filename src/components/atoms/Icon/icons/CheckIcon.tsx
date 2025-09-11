import React from "react";

export const CheckIcon: React.FC<{ size: number; color: string }> = ({
  size,
  color,
}) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path
      d="M12.8 3.657C12.8 3.891 12.711 4.125 12.532 4.303L5.218 11.618C5.04 11.797 4.806 11.886 4.571 11.886C4.337 11.886 4.103 11.796 3.925 11.618L1.268 8.961C1.089 8.783 1 8.549 1 8.314C1 7.792 1.427 7.4 1.914 7.4C2.148 7.4 2.382 7.489 2.561 7.668L4.571 9.68L11.24 3.011C11.417 2.832 11.651 2.743 11.886 2.743C12.374 2.743 12.8 3.134 12.8 3.657Z"
      fill={color}
    />
  </svg>
);
