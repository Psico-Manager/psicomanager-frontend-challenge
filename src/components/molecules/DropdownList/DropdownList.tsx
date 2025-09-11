import React from "react";
import styled from "styled-components";
import type { DropdownOption } from "../../atoms/Dropdown/Dropdown.types";

const ListContainer = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 10;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.neutral00};
  border: 1px solid ${({ theme }) => theme.colors.neutral30};
  border-radius: 0 0 4px 4px;
`;

const ListItem = styled.li<{
  $isSelected: boolean;
  $disabled: boolean;
}>`
  padding: 8px 12px;
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  user-select: none;

  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primary00 : theme.colors.neutral00};
  color: ${({ theme, $disabled, $isSelected }) => {
    if ($disabled) return theme.colors.neutral00;
    if ($isSelected) return theme.colors.neutral00;
    return theme.colors.neutral70;
  }};

  &:hover {
    background: ${({ theme }) => theme.colors.primary10};
    color: ${({ theme }) => theme.colors.neutral90};
  }
`;

export const DropdownList: React.FC<{
  options: DropdownOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  isOpen: boolean;
}> = ({ options, selectedValue, onSelect, isOpen }) => {
  if (!isOpen) return null;

  return (
    <ListContainer role="listbox">
      {options.map((option) => {
        const isSelected = option.value === selectedValue;
        return (
          <ListItem
            key={option.value}
            $isSelected={isSelected}
            $disabled={false}
            onMouseDown={() => onSelect(option.value)}
            role="option"
            aria-selected={isSelected}
          >
            {option.label}
          </ListItem>
        );
      })}
    </ListContainer>
  );
};
