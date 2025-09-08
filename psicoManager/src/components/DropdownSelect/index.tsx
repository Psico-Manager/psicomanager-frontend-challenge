import { BsCaretDownFill } from '@/icons';
import type { InterfaceOptionsProps } from '@/types';
import { useState, useRef, useEffect } from 'react';
import type { RefCallBack } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';

import {
	Container,
	Label,
	SelectBox,
	SelectedValue,
	Icon,
	OptionsList,
	Option,
	LabelRequired,
	ErrorMessage,
} from './styles';

interface DropdownSelectProps {
	label?: string;
	placeholder?: string;
	options: { value: string; label: string; disabled?: boolean }[];
	error?: string;
	defaultValue?: string;
	hideError?: boolean;
	required?: boolean;
	disabled?: boolean;
	interfaceOptions?: InterfaceOptionsProps;

	name?: string;
	value?: string;
	onChange?: (event: { target: { name?: string; value: string } }) => void;
	onBlur?: (event: { target: { name?: string; value: string } }) => void;
	ref?: RefCallBack;
}

export const DropdownSelect: React.FC<DropdownSelectProps> = ({
	label,
	placeholder,
	options,
	error,
	defaultValue,
	hideError,
	required,
	disabled,
	interfaceOptions,
	name,
	value,
	onChange,
	onBlur,
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [internalValue, setInternalValue] = useState<string | null>(defaultValue || null);
	const [focusedIndex, setFocusedIndex] = useState(-1);

	const selectRef = useRef<HTMLDivElement>(null);
	const optionsRef = useRef<(HTMLLIElement | null)[]>([]);

	const selected = value ?? internalValue;
	const enabledOptions = options.filter(option => !option.disabled);

	const handleSelect = (value: string) => {
		setInternalValue(value);
		if (name && onChange) onChange({ target: { name, value } });
		setIsOpen(false);
		setFocusedIndex(-1);
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		switch (event.key) {
			case 'Enter':
			case ' ': // Space
				event.preventDefault();
				if (!isOpen) {
					setIsOpen(true);
					setFocusedIndex(0);
				} else if (focusedIndex >= 0) {
					handleSelect(enabledOptions[focusedIndex].value);
				}
				break;

			case 'Escape':
				event.preventDefault();
				setIsOpen(false);
				setFocusedIndex(-1);
				selectRef.current?.focus();
				break;

			case 'ArrowDown':
				event.preventDefault();
				if (!isOpen) {
					setIsOpen(true);
					setFocusedIndex(0);
				} else {
					setFocusedIndex(prev => (prev < enabledOptions.length - 1 ? prev + 1 : 0));
				}
				break;

			case 'ArrowUp':
				event.preventDefault();
				if (isOpen) {
					setFocusedIndex(prev => (prev > 0 ? prev - 1 : enabledOptions.length - 1));
				}
				break;

			case 'Tab':
				setIsOpen(false);
				setFocusedIndex(-1);
				break;
		}
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;

			if (selectRef.current && !selectRef.current.contains(target)) {
				const clickedOption = (target as Element).closest('li[role="option"]');

				if (!clickedOption) {
					setIsOpen(false);
					setFocusedIndex(-1);
				}
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	let inputError: string | undefined;
	try {
		const {
			formState: { errors },
		} = useFormContext();
		inputError = name && errors && (errors as any)[name]?.message;
	} catch {
		inputError = error;
	}

	return (
		<Container $interfaceOptions={interfaceOptions || {}}>
			{label && (
				<Label>
					{label} {required && <LabelRequired>*</LabelRequired>}
				</Label>
			)}

			<SelectBox
				ref={selectRef}
				onClick={() => !disabled && setIsOpen(prev => !prev)}
				onKeyDown={handleKeyDown}
				onBlur={() => {
					if (onBlur) {
						onBlur({ target: { name, value: selected || '' } });
					}
				}}
				$disabled={disabled}
				$open={isOpen}
				$hasError={!!inputError}
				tabIndex={disabled ? -1 : 0}
				role="combobox"
				aria-expanded={isOpen}
				aria-haspopup="listbox"
				aria-required={required}
				aria-disabled={disabled}
				aria-invalid={!!inputError}
				aria-label={label || placeholder}
				aria-describedby={inputError ? `${name}-error` : undefined}>
				<SelectedValue $placeholder={!selected}>
					{selected ? options.find(opt => opt.value === selected)?.label : placeholder}
				</SelectedValue>
				<Icon $open={isOpen} aria-hidden="true">
					<BsCaretDownFill />
				</Icon>
			</SelectBox>

			{isOpen && (
				<OptionsList className="custom-cursor-dropdown" role="listbox" aria-label="Opções disponíveis">
					{options.map((opt, index) => {
						const enabledIndex = enabledOptions.findIndex(enabled => enabled.value === opt.value);
						const isFocused = enabledIndex === focusedIndex;

						return (
							<Option
								key={opt.value}
								ref={el => {
									optionsRef.current[index] = el;
								}}
								onClick={e => {
									e.preventDefault();
									e.stopPropagation();
									if (!opt.disabled) {
										handleSelect(opt.value);
									}
								}}
								$disabled={opt.disabled}
								$focused={isFocused}
								role="option"
								aria-selected={selected === opt.value}
								aria-disabled={opt.disabled}>
								{opt.label}
							</Option>
						);
					})}
				</OptionsList>
			)}

			{inputError && !hideError && (
				<ErrorMessage id={`${name}-error`} role="alert" aria-live="polite">
					{inputError}
				</ErrorMessage>
			)}
		</Container>
	);
};
