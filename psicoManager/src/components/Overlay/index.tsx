import { useSidebarStore } from '@/stores/ui';
import { useEffect } from 'react';

import { OverlayContainer } from './styles';

export const Overlay: React.FC = () => {
	const { isOpen, close } = useSidebarStore();

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isOpen) {
				close();
			}
		};

		document.addEventListener('keydown', handleEscape);
		return () => document.removeEventListener('keydown', handleEscape);
	}, [isOpen, close]);

	if (!isOpen) return null;

	return <OverlayContainer onClick={close} aria-label="Fechar menu de navegação" />;
};
