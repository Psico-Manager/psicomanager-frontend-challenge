interface BaseComponentProps {
  className?: string;
  "data-testid"?: string;
}

export interface DropdownListProps extends BaseComponentProps {
  options: Array<{
    value: string;
    label: string;
    disabled?: boolean;
  }>;
  selectedValue?: string;
  onSelect: (value: string) => void;
  isOpen: boolean;
  maxHeight?: number;
}
