import { IoClose5 } from '@/icons';
import styled from 'styled-components';

export const ModalHeader = styled.div`
	padding: 20px 20px 0 20px;
	flex-shrink: 0;
`;

export const Header = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 1rem;
`;

export const Title = styled.h1`
	font-size: 24px;
	font-weight: 600;
	color: ${({ theme }) => theme.colors.neutral[90]};
	font-family: 'Roboto', sans-serif;
`;

export const CloseIcon = styled(IoClose5)`
	font-size: 24px;
	color: ${({ theme }) => theme.colors.neutral[60]};
	cursor: pointer;
	transition: color 0.2s;

	&:hover {
		color: ${({ theme }) => theme.colors.neutral[90]};
	}
`;

export const Subtitle = styled.p`
	font-size: 16px;
	color: ${({ theme }) => theme.colors.neutral[70]};
	margin-bottom: 1.5rem;
	font-family: 'Roboto', sans-serif;
`;

export const ModalContent = styled.div`
	flex: 1;
	overflow-y: auto;
	padding: 0 20px;

	&::-webkit-scrollbar {
		width: 6px;
	}

	&::-webkit-scrollbar-track {
		background: ${({ theme }) => theme.colors.neutral[10]};
		border-radius: 3px;
	}

	&::-webkit-scrollbar-thumb {
		background: ${({ theme }) => theme.colors.neutral[30]};
		border-radius: 3px;

		&:hover {
			background: ${({ theme }) => theme.colors.neutral[40]};
		}
	}
`;

export const FormItem = styled.div`
	margin-bottom: 1.5rem;
`;

export const ModalFooter = styled.div`
	padding: 0 20px 20px 20px;
	flex-shrink: 0;
`;

export const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	margin-top: 2rem;
	padding-top: 1rem;
	border-top: 1px solid ${({ theme }) => theme.colors.neutral[20]};
`;

export const Buttons = styled.div`
	display: flex;
	gap: 1rem;
`;
