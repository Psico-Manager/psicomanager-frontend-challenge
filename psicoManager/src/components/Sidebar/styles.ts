import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

export const SidebarWrapper = styled.div<{ $isOpen?: boolean }>`
	position: fixed;
	z-index: ${({ theme }) => theme.zIndex.sticky + 10};
	height: 100%;
	top: 0;
	left: 0;

	width: 240px;
	background: ${({ theme }) => theme.colors.neutral[0]};
	box-shadow: ${({ theme }) => theme.shadows.lg};
	transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '-100%')});
	transition: transform 0.3s ease-out;

	@media (min-width: 1024px) {
		display: flex;
		flex-shrink: 0;
		width: 90px;
		transform: translateX(0) !important;
		background: transparent;
		box-shadow: none;
	}
`;

export const SidebarContainer = styled.div`
	display: flex;
	flex-direction: column;
	height: 100vh;
	background: ${({ theme }) => theme.colors.neutral[0]};

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.tabletLg}) {
			width: 100%;
			border-right: none;
			padding-top: 4rem; 
		}
	`}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			width: 90px;
			margin-top: 3.5rem;
			height: calc(100vh - 3.5rem);
			border-right: 1px solid ${theme.colors.neutral[40]};
		}
	`}
`;

export const SidebarInner = styled.div`
	display: flex;
	min-height: 0;
	flex: 1;
	flex-direction: column;
	overflow-y: visible;
`;

export const SidebarContent = styled.div`
	flex: 1;
`;

export const Nav = styled.nav`
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
`;

export const NavItemWrapper = styled.div`
	display: flex;
	width: 100%;
	align-items: center;

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.tabletLg}) {
			justify-content: flex-start;
			padding: 0 ${theme.spacing.lg};
		}
	`}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			height: 100%;
			justify-content: center;
		}
	`}
`;

export const NavItemLink = styled(Link)<{ $active?: boolean; $disabled?: boolean }>`
	display: flex;
	align-items: center;
	color: ${({ theme }) => theme.colors.neutral[80]};
	cursor: pointer;
	transition: all 0.2s;
	text-decoration: none;
	border-radius: ${({ theme }) => theme.borderRadius.lg};

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.tabletLg}) {
			flex-direction: row;
			width: 100%;
			height: 48px;
			padding: 0 ${theme.spacing.md};
			gap: ${theme.spacing.md};
			
			&:hover {
				background: ${theme.colors.neutral[10]};
			}
		}
	`}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			flex-direction: column;
			width: 80px;
			height: 62px;
			justify-content: center;
			gap: 4px;
		}
	`}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.colors.primary[0]};
		outline-offset: 2px;
	}

	${({ $active, theme }) =>
		$active &&
		css`
			background: ${theme.colors.primary[0]};
			color: ${theme.colors.neutral[0]};
		`}

	${({ $active, $disabled, theme }) =>
		!$active &&
		!$disabled &&
		css`
			&:hover {
				color: ${theme.colors.neutral[70]};
			}
		`}

	${({ $disabled, theme }) =>
		$disabled &&
		css`
			opacity: 0.4;
			cursor: not-allowed;
			color: ${theme.colors.neutral[50]};
		`}

	svg {
		font-size: 18px;
	}
`;

export const NavItemDiv = styled.div<{ $active?: boolean; $disabled?: boolean }>`
	display: flex;
	align-items: center;
	color: ${({ theme }) => theme.colors.neutral[80]};
	cursor: pointer;
	transition: all 0.2s;
	text-decoration: none;
	border-radius: ${({ theme }) => theme.borderRadius.lg};

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.tabletLg}) {
			flex-direction: row;
			width: 100%;
			height: 48px;
			padding: 0 ${theme.spacing.md};
			gap: ${theme.spacing.md};
			
			&:hover {
				background: ${theme.colors.neutral[10]};
			}
		}
	`}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			flex-direction: column;
			width: 80px;
			height: 62px;
			justify-content: center;
			gap: 4px;
		}
	`}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.colors.primary[0]};
		outline-offset: 2px;
	}

	${({ $active, theme }) =>
		$active &&
		css`
			background: ${theme.colors.primary[0]};
			color: ${theme.colors.neutral[0]};
		`}

	${({ $active, $disabled, theme }) =>
		!$active &&
		!$disabled &&
		css`
			&:hover {
				color: ${theme.colors.neutral[70]};
			}
		`}

	${({ $disabled, theme }) =>
		$disabled &&
		css`
			opacity: 0.4;
			cursor: not-allowed;
			color: ${theme.colors.neutral[50]};
		`}

	svg {
		font-size: 18px;
	}
`;

export const Label = styled.span`
	font-family: ${({ theme }) => theme.typography.fontFamily.sans};
	font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.tabletLg}) {
			font-size: ${theme.typography.fontSize.base};
			color: inherit;
		}
	`}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			font-size: ${theme.typography.fontSize.xs};
		}
	`}
`;
