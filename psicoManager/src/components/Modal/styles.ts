import styled from 'styled-components';

export const Overlay = styled.div`
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.25);
	backdrop-filter: blur(2px);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: ${({ theme }) => theme.zIndex.modal};
	animation: fadeIn 0.3s ease-out;

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}
`;

export const DialogContainer = styled.div`
	background: ${({ theme }) => theme.colors.neutral[0]};
	box-shadow: ${({ theme }) => theme.shadows.xl};
	border-radius: ${({ theme }) => theme.borderRadius.lg};
	width: 100%;
	display: flex;
	flex-direction: column;
	animation: scaleIn 0.3s ease-out;

	${({ theme }) => `
		
		@media (max-width: ${theme.breakpoints.tablet}) {
			margin: 24px;
			max-height: calc(100vh - 48px);
			border-radius: ${theme.borderRadius.lg};
		}

		@media (min-width: ${theme.breakpoints.tablet}) {
			margin: ${theme.spacing.lg};
			max-height: calc(100vh - ${theme.spacing['2xl']});
			max-width: 600px;
			border-radius: ${theme.borderRadius.xl};
		}

		@media (min-width: ${theme.breakpoints.desktop}) {
			margin: ${theme.spacing.xl};
			max-height: 90vh;
			max-width: 880px;
		}
	`}

	@keyframes scaleIn {
		from {
			opacity: 0;
			transform: translateY(20px) scale(0.95);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}
`;
