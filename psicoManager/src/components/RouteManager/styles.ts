import styled, { css } from 'styled-components';

export const ContentWrapper = styled.div<{ $hasNavbar?: boolean; $hasSidebarLeft?: boolean }>`
	display: flex;
	flex-direction: column;
	width: 100%;
	min-height: 100vh;

	${({ $hasNavbar }) => $hasNavbar && `padding-top: 3.5rem;`}

	${({ $hasSidebarLeft, theme }) =>
		$hasSidebarLeft &&
		css`
			@media (min-width: ${theme.breakpoints.tabletLg}) {
				padding-left: 90px;
				width: calc(100% - 90px);
			}
		`}

	padding-left: ${({ theme }) => theme.spacing.md};
	padding-right: ${({ theme }) => theme.spacing.md};

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tablet}) {
			padding-left: ${theme.spacing.lg};
			padding-right: ${theme.spacing.lg};
		}
		
		@media (min-width: ${theme.breakpoints.desktop}) {
			padding-left: ${theme.spacing.xl};
			padding-right: ${theme.spacing.xl};
		}
	`}

	${({ $hasSidebarLeft, theme }) =>
		$hasSidebarLeft &&
		css`
			@media (min-width: ${theme.breakpoints.tabletLg}) {
				padding-left: ${theme.spacing.lg};
			}
		`}
`;
