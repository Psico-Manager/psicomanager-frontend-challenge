import styled from 'styled-components';

export const Container = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
	min-height: calc(100vh - 3.5rem); 
	padding: ${({ theme }) => theme.spacing.lg};

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tablet}) {
			padding: ${theme.spacing.xl};
		}
		
		@media (min-width: ${theme.breakpoints.desktop}) {
			padding: ${theme.spacing['2xl']};
		}
	`}
`;
