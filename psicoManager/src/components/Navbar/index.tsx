import { MdSearch } from '@/icons';

import { TextInput } from '@/components/Input';

import { Avatar } from '../Avatar';
import { HamburgerButton } from '../HamburgerButton';
import { Notifications } from '../Notifications';
import {
	CameraIcon,
	Container,
	Content,
	IconBox,
	LeftItems,
	LogoImage,
	LogoSpacer,
	LogoWrapper,
	RightItems,
	SearchWrapper,
	Wrapper,
} from './styles';

export const Navbar: React.FC = () => {
	return (
		<Wrapper>
			<Container>
				<Content>
					<RightItems>
						<HamburgerButton />
						<LogoWrapper>
							<LogoImage src="/logo.png" alt="PsicoManager" />
							<LogoSpacer />
						</LogoWrapper>
						<SearchWrapper>
							<TextInput placeholder="Buscar cliente" icon={MdSearch} />
						</SearchWrapper>
					</RightItems>
					<LeftItems>
						<IconBox>
							<CameraIcon />
						</IconBox>
						<IconBox>
							<Notifications count={1} />
						</IconBox>
						<IconBox $customWidth="64px">
							<Avatar name="Admin User" />
						</IconBox>
					</LeftItems>
				</Content>
			</Container>
		</Wrapper>
	);
};
