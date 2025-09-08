import type { ChangeHandler, RefCallBack } from 'react-hook-form';

import { Label, Input, InputWrapper, CheckIcon } from './styles';

interface CheckBoxProps {
	name: string;
	label: string;
	checked?: boolean;
	disabled?: boolean;

	onChange?: (checked: boolean) => void;
	onBlur?: ChangeHandler;
	ref?: RefCallBack;

	'aria-describedby'?: string;

	required?: boolean;
}

export const CheckBox: React.FC<CheckBoxProps> = ({
	name,
	label,
	checked,
	disabled,
	onChange,
	onBlur,
	ref,
	'aria-describedby': ariaDescribedBy,
	required,
}) => {
	return (
		<Label>
			<InputWrapper>
				<Input
					type="checkbox"
					name={name}
					checked={checked}
					onChange={e => onChange?.(e.target.checked)}
					onBlur={onBlur}
					ref={ref}
					disabled={disabled}
					aria-describedby={ariaDescribedBy}
					aria-required={required}
					aria-label={label}
				/>

				<CheckIcon width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path
						d="M11.1295 1.80357C11.1295 1.63616 11.0625 1.46875 10.942 1.34821L10.0312 0.4375C9.91071 0.316964 9.7433 0.25 9.57589 0.25C9.40848 0.25 9.24107 0.316964 9.12054 0.4375L4.72768 4.83705L2.75893 2.86161C2.63839 2.74107 2.47098 2.67411 2.30357 2.67411C2.13616 2.67411 1.96875 2.74107 1.84821 2.86161L0.9375 3.77232C0.816964 3.89286 0.75 4.06027 0.75 4.22768C0.75 4.39509 0.816964 4.5625 0.9375 4.68304L4.27232 8.01786C4.39286 8.13839 4.56027 8.20536 4.72768 8.20536C4.89509 8.20536 5.0625 8.13839 5.18304 8.01786L10.942 2.25893C11.0625 2.13839 11.1295 1.97098 11.1295 1.80357Z"
						fill="white"
					/>
				</CheckIcon>
			</InputWrapper>
			{label}
		</Label>
	);
};
