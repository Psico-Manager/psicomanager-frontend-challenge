import type { IconType } from '@/icons';
import { AiOutlineLoading } from '@/icons';
import React, { forwardRef, useMemo, useState } from 'react';
import { Ripples } from 'react-ripples-continued';

import { ButtonComponent } from './styles';

interface ButtonProps {
	label: string;
	theme?: 'primary' | 'secondary' | 'tertiary';
	icon?: IconType;
	type?: 'button' | 'submit';
	loading?: boolean;
	disableLoading?: boolean;
	disableRipple?: boolean;
	'aria-label'?: string;
	'aria-describedby'?: string;
}

export type ButtonPropsWithChildren = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & ButtonProps;

export const Button = forwardRef<HTMLButtonElement, ButtonPropsWithChildren>(
	(
		{
			theme: variant = 'primary',
			onClick,
			disabled,
			loading,
			disableLoading,
			disableRipple,
			icon,
			label,
			type = 'button',
			'aria-label': ariaLabel,
			'aria-describedby': ariaDescribedBy,
			...rest
		},
		ref,
	) => {
		const [isLoading, setIsLoading] = useState(false);
		const isLoadingState = useMemo(
			() => (isLoading && !disableLoading) || loading || false,
			[isLoading, loading, disableLoading],
		);

		const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
			if (disabled || isLoadingState) return;
			if (!disableLoading) setIsLoading(true);
			await onClick?.(event);
			if (!disableLoading) setIsLoading(false);
		};

		const Icon = icon;

		return (
			<ButtonComponent
				{...rest}
				$variant={variant}
				type={type}
				ref={ref}
				onClick={handleClick}
				disabled={disabled || isLoadingState}
				aria-label={ariaLabel || (isLoadingState ? `${label} - Carregando` : label)}
				aria-describedby={ariaDescribedBy}
				aria-disabled={disabled || isLoadingState}>
				{isLoadingState ? (
					<AiOutlineLoading className="spin" aria-hidden="true" />
				) : (
					<>
						{Icon && <Icon aria-hidden="true" />} {label}
					</>
				)}

				{!disableRipple && (
					<Ripples duration={700} color="#08080850" blur={0.2} opacity={0.3} fillAndHold optimize />
				)}
			</ButtonComponent>
		);
	},
);
