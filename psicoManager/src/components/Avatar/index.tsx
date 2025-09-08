import { BsCaretDownFill } from '@/icons';
import { theme } from '@/styles/theme';
import { useMemo } from 'react';

import { Container, Image } from './styles';

interface AvatarProps {
	name?: string;
	size?: number;
	src?: string;
	alt?: string;
	className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name = 'User', size = 30, src, alt = 'Avatar', className }) => {
	const avatarURL = useMemo(
		() =>
			src ||
			`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${theme.colors.neutral[60].replace('#', '')}&color=${theme.colors.neutral[0].replace('#', '')}`,
		[name, src],
	);

	return (
		<Container className={className}>
			<Image src={avatarURL} alt={alt} style={{ width: `${size}px`, height: `${size}px` }} />
			<BsCaretDownFill style={{ color: theme.colors.neutral[80] }} />
		</Container>
	);
};
