import { useEffect, useRef } from 'react';

export const useFocusTrap = (isActive: boolean) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const previousActiveElement = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isActive) return;

		previousActiveElement.current = document.activeElement as HTMLElement;

		const container = containerRef.current;
		if (!container) return;

		const getFocusableElements = (): HTMLElement[] => {
			const focusableSelectors = [
				'button:not([disabled])',
				'input:not([disabled])',
				'select:not([disabled])',
				'textarea:not([disabled])',
				'a[href]',
				'[tabindex]:not([tabindex="-1"])',
				'[contenteditable="true"]',
			].join(', ');

			return Array.from(container.querySelectorAll(focusableSelectors));
		};

		const focusFirstElement = () => {
			const focusableElements = getFocusableElements();
			if (focusableElements.length > 0) {
				focusableElements[0].focus();
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Tab') return;

			const focusableElements = getFocusableElements();
			if (focusableElements.length === 0) return;

			const firstElement = focusableElements[0];
			const lastElement = focusableElements[focusableElements.length - 1];

			if (event.shiftKey) {

				if (document.activeElement === firstElement) {
					event.preventDefault();
					lastElement.focus();
				}
			} else {

				if (document.activeElement === lastElement) {
					event.preventDefault();
					firstElement.focus();
				}
			}
		};

		setTimeout(focusFirstElement, 100); // Pequeno delay para garantir que o modal está renderizado
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);

			if (previousActiveElement.current) {
				previousActiveElement.current.focus();
			}
		};
	}, [isActive]);

	return containerRef;
};
