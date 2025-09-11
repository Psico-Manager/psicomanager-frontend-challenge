import type {
  BaseComponentProps,
  VariantProps,
} from "../../../types/components";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body1"
  | "body2"
  | "caption"
  | "overline";

export interface TypographyProps
  extends BaseComponentProps,
    VariantProps<TypographyVariant> {
  children: React.ReactNode;
  component?: keyof JSX.IntrinsicElements;
  color?: string;
  align?: "left" | "center" | "right" | "justify";
  noWrap?: boolean;
  gutterBottom?: boolean;
}
