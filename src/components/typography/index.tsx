"use client";
import styled from "styled-components";

interface TypographyProps {
  text: string;
  fontWeight?: 300 | 400 | 500 | 600 | 700;
  fontSize?: number;
}

const StyledTypography = styled.p<{ fontWeight: number; fontSize: number }>`
  font-weight: ${(props) => props.fontWeight};
  font-size: ${(props) => props.fontSize}px;
  line-height: 24px;
  letter-spacing: 0%;
  margin: 0;
`;

export default function Typography({
  text,
  fontWeight = 400,
  fontSize = 18,
}: TypographyProps) {
  return (
    <StyledTypography fontWeight={fontWeight} fontSize={fontSize}>
      {text}
    </StyledTypography>
  );
}
