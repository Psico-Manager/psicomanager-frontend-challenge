import styled, { css } from 'styled-components';

export const Button = styled.button<{ $isOpen: boolean }>`
	display: flex;
	flex-direction: column;
	justify-content: space-around;
	width: 24px;
	height: 24px;
	background: transparent;
	border: none;
	cursor: pointer;
	padding: 0;
	position: relative;
	z-index: ${({ theme }) => theme.zIndex.modal + 50};

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.colors.primary[0]};
		outline-offset: 2px;
		border-radius: ${({ theme }) => theme.borderRadius.sm};
	}

	transition: all 0.3s linear;

	${({ $isOpen }) =>
		$isOpen &&
		css`
			transform: rotate(45deg);
		`}
`;

export const Line = styled.div`
	width: 24px;
	height: 3px;
	background: ${({ theme }) => theme.colors.neutral[80]};
	border-radius: ${({ theme }) => theme.borderRadius.sm};
	transition: all 0.3s linear;
	position: relative;
	transform-origin: 1px;

	&:first-child {
		${Button}[data-open='true'] & {
			transform: rotate(90deg);
			width: 20px;
		}
	}

	&:nth-child(2) {
		${Button}[data-open='true'] & {
			opacity: 0;
			transform: translateX(20px);
		}
	}

	&:last-child {
		${Button}[data-open='true'] & {
			transform: rotate(-90deg);
			width: 20px;
		}
	}

	${Button}:hover & {
		background: ${({ theme }) => theme.colors.primary[0]};
	}
`;
