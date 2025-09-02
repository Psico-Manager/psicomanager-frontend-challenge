"use client";
import { colorPalette } from "@/constants/color-palette";
import styled from "styled-components";
import { useState, useRef, useEffect } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  position: relative;
`;

const Label = styled.label<{ $disabled?: boolean }>`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => {
    if (props.$disabled) return colorPalette.neutral["40"];
    return colorPalette.neutral["80"];
  }};
  transition: color 0.2s ease;
`;

const SelectWrapper = styled.div<{
  $isOpen: boolean;
  $isHovered: boolean;
  disabled?: boolean;
}>`
  position: relative;
  width: 100%;
  height: 32px;
  border: 1px solid;
  border-radius: 4px;
  background-color: ${colorPalette.neutral["00"]};
  transition: all 0.2s ease;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: 1;

  border-color: ${colorPalette.neutral["30"]};

  ${(props) =>
    props.$isHovered &&
    !props.disabled &&
    !props.$isOpen &&
    `
    border-color: ${colorPalette.main.primary["20"]};
  `}

  ${(props) =>
    props.$isOpen &&
    !props.disabled &&
    `
    border-color: ${colorPalette.main.primary["00"]};
  
  `}

  ${(props) =>
    props.disabled &&
    `
    border-color: ${colorPalette.neutral["20"]};
    background-color: ${colorPalette.neutral["05"]};
    cursor: not-allowed;
  `}
`;

const SelectButton = styled.div<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 4px 16px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: ${(props) => {
    if (props.disabled) return colorPalette.neutral["40"];
    return colorPalette.neutral["90"];
  }};
  cursor: inherit;
`;

const PlaceholderText = styled.span`
  color: ${colorPalette.neutral["50"]};
  font-style: italic;
`;

const ArrowIcon = styled.div<{ $isOpen: boolean; disabled?: boolean }>`
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 6px solid
    ${(props) => {
      if (props.disabled) return colorPalette.neutral["40"];
      return colorPalette.neutral["60"];
    }};
  transition: transform 0.2s ease;
  transform: ${(props) => (props.$isOpen ? "rotate(180deg)" : "rotate(0deg)")};
`;

const DropdownList = styled.ul<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: ${colorPalette.neutral["00"]};
  border: 1px solid ${colorPalette.neutral["30"]};
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 200px;
  overflow-y: auto;
  margin: 2px 0 0 0;
  padding: 0;
  list-style: none;
  display: ${(props) => (props.$isOpen ? "block" : "none")};
`;

const DropdownOption = styled.li<{ $isHovered: boolean }>`
  padding: 4px 16px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: ${colorPalette.neutral["90"]};
  cursor: pointer;
  transition: background-color 0.2s ease;

  background-color: ${(props) =>
    props.$isHovered ? colorPalette.main.primary["00"] : "transparent"};
  color: ${(props) =>
    props.$isHovered ? colorPalette.neutral["00"] : colorPalette.neutral["90"]};

  &:first-child {
    border-radius: 4px 4px 0 0;
  }

  &:last-child {
    border-radius: 0 0 4px 4px;
  }

  &:only-child {
    border-radius: 4px;
  }
`;

export default function Select({
  label,
  options,
  value,
  placeholder = "-- Selecione --",
  onChange,
  disabled = false,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredOptionIndex, setHoveredOptionIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleOptionClick = (optionValue: string) => {
    if (!disabled) {
      onChange?.(optionValue);
      setIsOpen(false);
      setHoveredOptionIndex(-1);
    }
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setHoveredOptionIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <Container ref={containerRef}>
      <Label $disabled={disabled}>{label}</Label>
      <SelectWrapper
        $isOpen={isOpen}
        $isHovered={isHovered}
        disabled={disabled}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleToggle}
      >
        <SelectButton disabled={disabled}>
          {selectedOption ? (
            selectedOption.label
          ) : (
            <PlaceholderText>{placeholder}</PlaceholderText>
          )}
          <ArrowIcon $isOpen={isOpen} disabled={disabled} />
        </SelectButton>
      </SelectWrapper>
      <DropdownList $isOpen={isOpen}>
        {options.map((option, index) => (
          <DropdownOption
            key={option.value}
            $isHovered={hoveredOptionIndex === index}
            onClick={() => handleOptionClick(option.value)}
            onMouseEnter={() => setHoveredOptionIndex(index)}
            onMouseLeave={() => setHoveredOptionIndex(-1)}
          >
            {option.label}
          </DropdownOption>
        ))}
      </DropdownList>
    </Container>
  );
}
