"use client";
import styled from "styled-components";
import { useState } from "react";

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: ${(props) => (props.onClick ? "pointer" : "default")};
`;

const CheckboxInput = styled.input`
  display: none;
`;

const CheckboxCustom = styled.div<{ checked: boolean; disabled?: boolean }>`
  width: 20px;
  height: 20px;
  border: 2px solid ${(props) => (props.checked ? "#4C5FD5" : "#CCCCCC")};
  border-radius: 4px;
  background-color: ${(props) => (props.checked ? "#4C5FD5" : "white")};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};

  &:hover {
    border-color: ${(props) => (props.disabled ? "#CCCCCC" : "#4C5FD5")};
  }
`;

const CheckIcon = styled.svg<{ checked: boolean }>`
  width: 12px;
  height: 12px;
  fill: white;
  opacity: ${(props) => (props.checked ? 1 : 0)};
  transition: opacity 0.2s ease;
`;

const Label = styled.label<{ disabled?: boolean }>`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: ${(props) => (props.disabled ? "#CCCCCC" : "#333333")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
`;

export default function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false,
}: CheckboxProps) {
  const [isChecked, setIsChecked] = useState(checked);

  const handleChange = () => {
    if (disabled) return;

    const newChecked = !isChecked;
    setIsChecked(newChecked);
    onChange?.(newChecked);
  };

  return (
    <CheckboxContainer onClick={handleChange}>
      <CheckboxInput
        type="checkbox"
        checked={isChecked}
        onChange={() => {}}
        disabled={disabled}
      />

      <CheckboxCustom checked={isChecked} disabled={disabled}>
        <CheckIcon checked={isChecked} viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </CheckIcon>
      </CheckboxCustom>

      <Label disabled={disabled}>{label}</Label>
    </CheckboxContainer>
  );
}
