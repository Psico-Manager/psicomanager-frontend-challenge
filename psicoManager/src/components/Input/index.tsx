import type { IconType } from '@/icons';
import { theme } from '@/styles/theme';
import type { InterfaceOptionsProps } from '@/types';
import { useMemo, useState, forwardRef } from 'react';
import type { ChangeHandler, RefCallBack } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';

import { applyMask } from '@/utils';

import { Container, ErrorMessage, InputBox, InputWrapper, Label, LabelRequired } from './styles';

export type BaseInputChildProps<T = any> = {
	value: T;
	setValue: (value: T) => void;
	error: string;
	register?: any;
};

export type BaseInputValueState = [any, React.Dispatch<React.SetStateAction<any>>];
export type BaseInputErrorState = [string, React.Dispatch<React.SetStateAction<string>>];
type BaseInputChildren<T = any> = (props: BaseInputChildProps<T>) => React.ReactNode;

export interface BaseInputProps {
	label?: string;
	valueState?: BaseInputValueState;
	error?: string;
	defaultValue?: any;
	preChange?: (value: any) => any;
	children?: BaseInputChildren;
	interfaceOptions?: InterfaceOptionsProps;
	hideError?: boolean;
	required?: boolean;
	disabled?: boolean;

	name?: string;
	value?: any;
	onChange?: ChangeHandler;
	onBlur?: ChangeHandler;
	ref?: RefCallBack;
}

export const BaseInput: React.FC<BaseInputProps> = ({
	label,
	valueState,
	defaultValue,
	preChange,
	interfaceOptions,
	hideError,
	required,
	disabled,
	name,
	value,
	onChange,
	children,
	error,
}) => {
	const [inputValue, setInputValue] = valueState || useState(defaultValue || '');

	const handleChangeValue = (new_value: any) => {
		let newInputValue = new_value;
		if (preChange) newInputValue = preChange(new_value);

		setInputValue(newInputValue);

		if (onChange) onChange({ target: { name, value: newInputValue } });
	};

	let rhfError: string | undefined;
	let rhfRegister: any = {};

	try {
		const {
			register,
			formState: { errors },
		} = useFormContext();

		if (name && !value && !onChange) {
			rhfRegister = register(name, { required: required });
		}

		rhfError = name && errors && (errors as any)[name]?.message;
	} catch {
		rhfError = undefined;
	}

	const inputError = rhfError || error;

	if (value !== undefined && value !== inputValue) {
		setInputValue(value);
	}

	const childProps = useMemo(
		() => ({
			value: inputValue,
			setValue: handleChangeValue,
			error: inputError || '',
			register: rhfRegister,
		}),
		[inputValue, inputError, rhfRegister],
	);

	return (
		<Container $interfaceOptions={interfaceOptions || {}}>
			{label && (
				<Label $disabled={disabled}>
					{label} {required && <LabelRequired>*</LabelRequired>}
				</Label>
			)}

			<div>{children?.(childProps)}</div>

			{inputError && !hideError && (
				<ErrorMessage id={`${name}-error`} role="alert" aria-live="polite">
					{inputError}
				</ErrorMessage>
			)}
		</Container>
	);
};

type TextInputProps = BaseInputProps & {
	placeholder?: string;
	interfaceOptions?: Record<string, any>;
	icon?: IconType;
	type?: React.InputHTMLAttributes<HTMLInputElement>['type'];
	readOnly?: boolean;
	onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
	onClickButton?: () => Promise<void>;
	mask?: string;
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
	const [isLoadingButton, setIsLoadingButton] = useState(false);

	const handleOnClickButton = async () => {
		if (isLoadingButton) return;
		setIsLoadingButton(true);
		await props.onClickButton?.();
		setIsLoadingButton(false);
	};

	const handleOnKeyDown: React.KeyboardEventHandler<HTMLInputElement> = event => {
		if (event.key === 'Enter' && props.onClickButton) {
			event.preventDefault();
			handleOnClickButton();
		}
	};

	return (
		<BaseInput {...props}>
			{(baseInputProps: BaseInputChildProps) => (
				<InputWrapper>
					{props.icon && (
						<props.icon
							style={{
								position: 'absolute',
								left: '0.5rem',
								top: '50%',
								transform: 'translateY(-50%)',
								color: theme.colors.neutral[60],
							}}
						/>
					)}

					<InputBox
						name={baseInputProps.register?.name || props.name}
						type={props.type || 'text'}
						placeholder={props.placeholder}
						value={props.mask ? applyMask(baseInputProps.value ?? '', props.mask) : baseInputProps.value}
						onChange={event => {
							const rawValue = event.target.value;

							if (props.mask) {
								const digits = rawValue.replace(/\D/g, '');
								baseInputProps.setValue(digits);

								if (baseInputProps.register?.onChange) {
									baseInputProps.register.onChange({
										target: { name: props.name, value: digits },
									});
								}
							} else {
								baseInputProps.setValue(rawValue);

								if (baseInputProps.register?.onChange) {
									baseInputProps.register.onChange(event);
								}
							}
						}}
						onPaste={props.onPaste}
						onKeyDown={handleOnKeyDown}
						required={props.required}
						disabled={props.disabled}
						ref={baseInputProps.register?.ref || ref}
						readOnly={props.readOnly}
						$hasError={baseInputProps.error.length > 0}
						$hasIcon={!!props.icon}
						aria-label={props.label || props.placeholder}
						aria-describedby={baseInputProps.error ? `${props.name}-error` : undefined}
						aria-invalid={baseInputProps.error.length > 0}
						aria-required={props.required}
					/>
				</InputWrapper>
			)}
		</BaseInput>
	);
});
