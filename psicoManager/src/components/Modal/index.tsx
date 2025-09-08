import { useFocusTrap } from '@/hooks';
import type { ReactNode } from 'react';
import { useEffect } from 'react';

import { DialogContainer, Overlay } from './styles';

interface CenteredDialogsProps {
	children: ReactNode;
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
	afterLeave?: () => void;
	closeOnEscape?: boolean;
	closeOnOverlayClick?: boolean;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	'aria-describedby'?: string;
	className?: string;
}

export const CenteredDialog: React.FC<CenteredDialogsProps> = ({
	children,
	isOpen,
	setIsOpen,
	closeOnEscape = true,
	closeOnOverlayClick = true,
	className,
	...ariaProps
}) => {
	const focusTrapRef = useFocusTrap(isOpen);

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isOpen && closeOnEscape) {
				setIsOpen(false);
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [isOpen, setIsOpen, closeOnEscape]);

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}

		return () => {
			document.body.style.overflow = '';
		};
	}, [isOpen]);

	const handleOverlayClick = () => {
		if (closeOnOverlayClick) {
			setIsOpen(false);
		}
	};

	return (
		<>
			{isOpen && (
				<Overlay
					data-testid="modal-overlay"
					onClick={handleOverlayClick}
					className={className}
					role="dialog"
					aria-modal="true"
					tabIndex={-1}
					aria-labelledby={ariaProps['aria-labelledby'] || 'dialog-title'}
					aria-label={ariaProps['aria-label']}
					aria-describedby={ariaProps['aria-describedby']}>
					<DialogContainer ref={focusTrapRef} onClick={e => e.stopPropagation()} role="document">
						{children}
					</DialogContainer>
				</Overlay>
			)}
		</>
	);
};
