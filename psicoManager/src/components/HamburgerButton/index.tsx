import { useSidebarStore } from '@/stores/ui';

import { Button, Line } from './styles';

interface HamburgerButtonProps {
	className?: string;
}

export const HamburgerButton: React.FC<HamburgerButtonProps> = ({ className }) => {
	const { isOpen, toggle } = useSidebarStore();

	return (
		<Button
			type="button"
			onClick={toggle}
			className={className}
			$isOpen={isOpen}
			aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
			aria-expanded={isOpen}
			aria-controls="sidebar-navigation">
			<Line />
			<Line />
			<Line />
		</Button>
	);
};
