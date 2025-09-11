import React from "react";
import styled from "styled-components";
import type { TypographyProps, TypographyVariant } from "./Typography.types";

const getTypographyStyles = (variant: TypographyVariant) => {
  const styles = {
    heading1: ({ theme }: any) => theme.typography.heading1,
    heading2: ({ theme }: any) => theme.typography.heading2,
    heading3: ({ theme }: any) => theme.typography.heading3,
    heading4: ({ theme }: any) => theme.typography.heading4,
    body1Bold: ({ theme }: any) => theme.typography.body1Bold,
    body1Regular: ({ theme }: any) => theme.typography.body1Regular,
    body2Bold: ({ theme }: any) => theme.typography.body2Bold,
    body2Semi: ({ theme }: any) => theme.typography.body2Semi,
    body2Regular: ({ theme }: any) => theme.typography.body2Regular,
    body4Bold: ({ theme }: any) => theme.typography.body4Bold,
    body4Regular: ({ theme }: any) => theme.typography.body4Regular,
    caption: ({ theme }: any) => theme.typography.caption,
  };

  return styles[variant];
};

const getDefaultElement = (
  variant: TypographyVariant
): keyof JSX.IntrinsicElements => {
  if (variant.startsWith("heading")) {
    const level = variant.replace("heading", "");
    return `h${level}` as keyof JSX.IntrinsicElements;
  }

  if (variant === "caption") return "span";

  return "p";
};

const StyledTypography = styled.div<{
  $variant: TypographyVariant;
  $color?: string;
}>`
  margin: 0;
  padding: 0;

  font-family: ${({ $variant }) =>
    getTypographyStyles($variant)({ theme: { typography: {} } }).fontFamily};
  font-size: ${({ $variant }) =>
    getTypographyStyles($variant)({ theme: { typography: {} } }).fontSize};
  font-weight: ${({ $variant }) =>
    getTypographyStyles($variant)({ theme: { typography: {} } }).fontWeight};
  line-height: ${({ $variant }) =>
    getTypographyStyles($variant)({ theme: { typography: {} } }).lineHeight};

  color: ${({ theme, $color }) => $color || theme.colors.neutral90};

  ${({ $variant, theme }) => {
    const styles = getTypographyStyles($variant)({ theme });
    return `
      font-family: ${styles.fontFamily};
      font-size: ${styles.fontSize};
      font-weight: ${styles.fontWeight};
      line-height: ${styles.lineHeight};
      ${
        styles.textDecoration
          ? `text-decoration: ${styles.textDecoration};`
          : ""
      }
    `;
  }}
`;

export const Typography: React.FC<TypographyProps> = ({
  variant,
  children,
  color,
  className,
  as,
  ...rest
}) => {
  const Element = as || getDefaultElement(variant);

  return (
    <StyledTypography
      as={Element}
      $variant={variant}
      $color={color}
      className={className}
      {...rest}
    >
      {children}
    </StyledTypography>
  );
};
