import { colors } from "../tokens/colors";
import { typography } from "../tokens/typography";
import { spacing } from "../tokens/spacing";
import { shadows } from "../tokens/shadows";
import { breakpoints } from "../tokens/breakpoints";

export const theme = {
  colors,
  typography,
  spacing,
  shadows,
  breakpoints,
} as const;

export type Theme = typeof theme;
