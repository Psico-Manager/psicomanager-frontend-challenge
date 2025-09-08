import { addZero } from '@/utils';

import { Badge, Container, Icon } from './styles';

interface NotificationIconProps {
	count?: number;
	onClick?: () => void;
	disabled?: boolean;
}

export const NotificationIcon: React.FC<NotificationIconProps> = ({ count, onClick, disabled }) => {
	return (
		<Container
			as="button"
			onClick={onClick}
			disabled={disabled}
			aria-label={`Notificações${count ? ` (${count})` : ''}`}>
			<Icon />
			{count !== undefined && count > 0 && <Badge>{addZero(count)}</Badge>}
		</Container>
	);
};

export const Notifications = NotificationIcon;
