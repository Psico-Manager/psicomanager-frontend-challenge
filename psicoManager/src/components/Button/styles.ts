import type { Theme } from '@/styles/theme';
import styled, { css } from 'styled-components';

export type ButtonTheme = 'primary' | 'secondary' | 'tertiary';

const variantStyles = {
	primary: ({ theme }: { theme: Theme }) => css`
		background-color: ${theme.colors.primary[0]};
		color: ${theme.colors.primary[10]};

		&:hover {
			background-color: ${theme.colors.primary[30]};
		}

		&:disabled {
			background-color: ${theme.colors.neutral[30]};
			color: ${theme.colors.neutral[5]};
		}
	`,
	secondary: ({ theme }: { theme: Theme }) => css`
		background-color: ${theme.colors.neutral[0]};
		border: 1px solid ${theme.colors.primary[0]};
		color: ${theme.colors.primary[0]};

		&:hover {
			background-color: ${theme.colors.primary[10]};
			border-color: ${theme.colors.primary[0]};
			color: ${theme.colors.primary[0]};
		}

		&:disabled {
			background-color: ${theme.colors.neutral[5]};
			border-color: ${theme.colors.neutral[30]};
			color: ${theme.colors.neutral[30]};
		}
	`,
	tertiary: ({ theme }: { theme: Theme }) => css`
		background-color: ${theme.colors.neutral[0]};
		border: 1px solid ${theme.colors.neutral[60]};
		color: ${theme.colors.neutral[60]};

		&:hover {
			background-color: ${theme.colors.neutral[0]};
			border-color: ${theme.colors.neutral[90]};
			color: ${theme.colors.neutral[90]};
		}

		&:disabled {
			background-color: ${theme.colors.neutral[5]};
			border-color: ${theme.colors.neutral[30]};
			color: ${theme.colors.neutral[30]};
		}
	`,
};

export const ButtonComponent = styled.button<{ $variant?: ButtonTheme }>`
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: ${({ theme }) => theme.spacing.sm};
	overflow: hidden;
	border-radius: ${({ theme }) => theme.borderRadius.lg};
	padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};

	font-size: ${({ theme }) => theme.typography.fontSize.base};
	font-family: ${({ theme }) => theme.typography.fontFamily.sans};
	font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

	${({ $variant = 'primary', theme }) => variantStyles[$variant]({ theme })}
	&:disabled {
		cursor: not-allowed;
	}

	transition: ${({ theme }) => theme.transitions.normal};
`;
