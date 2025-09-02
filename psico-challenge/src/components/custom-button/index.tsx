"use client";
import { colorPalette } from "@/constants/color-palette";
import styled from "styled-components";

interface CustomButtonProps {
  type: "primary" | "secondary" | "tertiary";
  text: string;
  icon?: React.ReactElement;
  disabled?: boolean;
  onClick?: () => void;
}

const Button = styled.button<{ $buttonType: string; disabled?: boolean }>`
  padding: 4px 32px;
  border-radius: 8px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-weight: 400;
  font-size: 16px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: 1px solid transparent;

  ${(props) =>
    props.$buttonType === "primary" &&
    `
    background-color:  ${colorPalette.main.primary["00"]};
    color: ${colorPalette.main.primary["10"]};
    border-color: ${colorPalette.main.primary["00"]};
    
    &:hover:not(:disabled) {
      background-color:  ${colorPalette.main.primary["30"]};
      color: ${colorPalette.main.primary["10"]};
      border-color: ${colorPalette.main.primary["30"]};
    }
    
    &:disabled {
      background-color: ${colorPalette.neutral["30"]};
      color: ${colorPalette.neutral["05"]};
      border-color:${colorPalette.neutral["30"]};
    }
  `}

  ${(props) =>
    props.$buttonType === "secondary" &&
    `
    background-color: ${colorPalette.neutral["00"]};
    color:  ${colorPalette.main.primary["00"]};
    border-color: ${colorPalette.main.primary["00"]};
    
    &:hover:not(:disabled) {
     background-color: ${colorPalette.main.primary[10]};
     color:  ${colorPalette.main.primary["00"]};
     border-color: ${colorPalette.main.primary["00"]};
    }
    
    &:disabled {
       background-color: ${colorPalette.neutral["05"]};
      color: ${colorPalette.neutral["30"]};
      border-color:${colorPalette.neutral["30"]};
    }
  `}
  
  ${(props) =>
    props.$buttonType === "tertiary" &&
    `
      background-color: ${colorPalette.neutral["00"]};
      color: ${colorPalette.neutral["90"]};
      border-color:${colorPalette.neutral["90"]};
    
    &:hover:not(:disabled) {
      background-color: ${colorPalette.neutral["00"]};
      color: ${colorPalette.neutral["90"]};
      border-color:${colorPalette.neutral["90"]};
    }
    
    &:disabled {
      background-color: ${colorPalette.neutral["05"]};
      color: ${colorPalette.neutral["30"]};
      border-color:${colorPalette.neutral["30"]};
    }
  `}
`;

export default function CustomButton({
  type = "primary",
  text,
  icon,
  disabled = false,
  onClick,
}: CustomButtonProps) {
  return (
    <Button $buttonType={type} disabled={disabled} onClick={onClick}>
      {icon && <span>{icon}</span>}
      {text}
    </Button>
  );
}
