import type { InterfaceOptionsProps } from '@/types';
import styled, { css } from 'styled-components';

export const Container = styled.div<{ $interfaceOptions?: InterfaceOptionsProps }>`
	display: flex;
	flex-direction: column;
	gap: ${({ theme }) => theme.spacing.xs};
	width: ${({ $interfaceOptions }) => ($interfaceOptions?.width ? $interfaceOptions.width : '220px')};
	position: relative;
	font-family: ${({ theme }) => theme.typography.fontFamily.sans};
`;

export const Label = styled.label<{ $disabled?: boolean }>`
	font-size: ${({ theme }) => theme.typography.fontSize.base};
	line-height: ${({ theme }) => theme.typography.lineHeight.normal};
	color: ${({ $disabled, theme }) => ($disabled ? theme.colors.neutral[60] : theme.colors.neutral[90])};
	font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

export const LabelRequired = styled.span`
	color: ${({ theme }) => theme.colors.feedback.error.medium};
`;

export const ErrorMessage = styled.span`
	color: ${({ theme }) => theme.colors.feedback.error.medium};
	font-size: ${({ theme }) => theme.typography.fontSize.xs};
	line-height: ${({ theme }) => theme.typography.lineHeight.tight};
	font-weight: ${({ theme }) => theme.typography.fontWeight.normal};
`;

export const InputWrapper = styled.div`
	position: relative;
	display: flex;

	input {
		font-size: ${({ theme }) => theme.typography.fontSize.base};
		line-height: ${({ theme }) => theme.typography.lineHeight.normal};
		font-family: ${({ theme }) => theme.typography.fontFamily.sans};
	}
`;

export const InputBox = styled.input<{ $hasError?: boolean; $hasIcon?: boolean }>`
	width: 100%;
	min-height: 38px; 
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 8px 12px; 
	border: 1px solid
		${({ $hasError, theme }) => ($hasError ? theme.colors.feedback.error.medium : theme.colors.neutral[30])};
	border-radius: 4px; 
	background: ${({ disabled, theme }) => (disabled ? theme.colors.neutral[10] : theme.colors.neutral[0])};
	cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'text')};
	color: ${({ theme }) => theme.colors.neutral[60]};
	font-size: ${({ theme }) => theme.typography.fontSize.base};
	font-family: ${({ theme }) => theme.typography.fontFamily.sans};
	transition: ${({ theme }) => theme.transitions.normal};

	${({ $hasIcon }) =>
		$hasIcon
			? css`
					padding-left: 2rem;
				`
			: ''}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.colors.primary[0]};
		outline-offset: 2px;
		border-color: ${({ theme }) => theme.colors.primary[0]};
	}

	&:focus {
		outline: none;
		color: ${({ theme }) => theme.colors.neutral[70]};
		border-color: ${({ theme }) => theme.colors.primary[0]};
	}

	&:hover:not(:disabled) {
		color: ${({ theme }) => theme.colors.neutral[60]};
		border-color: ${({ theme }) => theme.colors.neutral[90]};
	}
`;
