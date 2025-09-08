import { BsFillCameraVideoFill, FaBars } from '@/icons';
import styled from 'styled-components';

export const Wrapper = styled.nav`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	width: 100%;
	z-index: ${({ theme }) => theme.zIndex.sticky};
	background: ${({ theme }) => theme.colors.neutral[0]};
	border-bottom: 1px solid ${({ theme }) => theme.colors.neutral[40]};
`;

export const Container = styled.div`
	width: 100%;
	height: 3.5rem;
	max-height: 3.5rem;
	padding: 0 ${({ theme }) => theme.spacing.md};

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tablet}) {
			padding: 0 ${theme.spacing.lg};
		}
		
		@media (min-width: ${theme.breakpoints.desktop}) {
			padding: 0 ${theme.spacing.xl};
		}
	`}
`;

export const Content = styled.div`
	display: flex;
	height: 100%;
	width: 100%;
	justify-content: space-between;
`;

export const RightItems = styled.div`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing.sm};
	flex: 1;

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tablet}) {
			gap: ${theme.spacing.md};
		}
		
		@media (min-width: ${theme.breakpoints.desktop}) {
			gap: ${theme.spacing.lg};
		}
	`}

	> button:first-child {
		${({ theme }) => `
			@media (min-width: ${theme.breakpoints.tabletLg}) {
				display: none;
			}
		`}
	}
`;

export const LogoWrapper = styled.div`
	display: flex;
	align-items: center;
	display: none;

	@media (min-width: 1024px) {
		display: flex;
	}
`;

export const MenuWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;
	padding-left: 1rem;

	@media (min-width: 1024px) {
		display: none;
	}
`;

export const Menu = styled(FaBars)`
	cursor: pointer;
`;

export const LogoImage = styled.img`
	width: 137px;
	height: 22px;
	padding-left: 25px;
	padding-right: 16px;
`;

export const LogoSpacer = styled.div`
	width: 1px;
	height: 100%;
	background-color: ${({ theme }) => theme.colors.neutral[10]};
`;

export const SearchWrapper = styled.div`
	display: flex;
	align-items: center;
	flex: 1;
	max-width: 400px;

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.mobileLg}) {
			display: none;
		}
		
		@media (min-width: ${theme.breakpoints.mobileLg}) {
			max-width: 200px;
		}
		
		@media (min-width: ${theme.breakpoints.tablet}) {
			max-width: 300px;
		}
		
		@media (min-width: ${theme.breakpoints.desktop}) {
			max-width: 400px;
		}
	`}
`;

export const LeftItems = styled.div`
	display: flex;
	align-items: center;
	gap: ${({ theme }) => theme.spacing.sm};

	${({ theme }) => `
		@media (max-width: ${theme.breakpoints.mobileLg}) {
			gap: ${theme.spacing.xs};

			> div:first-child {
				display: none;
			}
		}
	`}
`;

export const IconBox = styled.div<{ $customWidth?: string }>`
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100%;
	min-width: ${({ $customWidth }) => $customWidth || '40px'};

	${({ theme }) => `
		@media (min-width: ${theme.breakpoints.tablet}) {
			min-width: ${({ $customWidth }: { $customWidth?: string }) => $customWidth || '50px'};
		}
	`}
`;

export const CameraIcon = styled(BsFillCameraVideoFill)`
	font-size: 20px;
	color: ${({ theme }) => theme.colors.primary[40]};
`;
