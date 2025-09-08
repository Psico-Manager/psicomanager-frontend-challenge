import styled from 'styled-components';

export const OverlayContainer = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(0, 0, 0, 0.5);
	z-index: ${({ theme }) => theme.zIndex.sticky};
	backdrop-filter: blur(2px);

	animation: fadeIn 0.3s ease-out;

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tabletLg}) {
			display: none;
		}
	`}
`;
