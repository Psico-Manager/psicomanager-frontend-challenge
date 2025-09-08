import type { NavigationTab } from '@/hooks';
import { useNavigationItems, useSidebarStore } from '@/stores/ui';
import { useMemo, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import {
	SidebarWrapper,
	SidebarContent,
	SidebarContainer,
	SidebarInner,
	Nav,
	NavItemLink,
	NavItemDiv,
	Label,
	NavItemWrapper,
} from './styles';

interface SidebarItemProps {
	item: NavigationTab;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ item }) => {
	const location = useLocation();
	const { close } = useSidebarStore();
	const isActive = useMemo(() => item.url === location.pathname, [item, location]);
	const isClickable = item.id === 'financial';

	const handleClick = () => {
		if (isClickable) {
			close();
		}
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			handleClick();
		}
	};

	return (
		<NavItemWrapper key={item.name} id={`menu-item-${item.name}`}>
			{isClickable ? (
				<NavItemLink
					to={item.url}
					$active={isActive}
					onClick={handleClick}
					aria-label={`Navegar para ${item.name}`}
					role="menuitem">
					{item.icon && <item.icon aria-hidden="true" />}
					<Label>{item.name}</Label>
				</NavItemLink>
			) : (
				<NavItemDiv
					$active={false}
					$disabled
					aria-label={`${item.name} - Em desenvolvimento`}
					role="menuitem"
					aria-disabled="true"
					tabIndex={0}
					onKeyDown={handleKeyDown}>
					{item.icon && <item.icon aria-hidden="true" />}
					<Label>{item.name}</Label>
				</NavItemDiv>
			)}
		</NavItemWrapper>
	);
};

export const SidebarLeft: React.FC = () => {
	const navigationItems = useNavigationItems();
	const { isOpen, close } = useSidebarStore();
	const sidebarRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				isOpen &&
				sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node) &&
				window.innerWidth < 1024
			) {
				close();
			}
		};

		if (isOpen) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen, close]);

	return (
		<SidebarWrapper ref={sidebarRef} $isOpen={isOpen}>
			<SidebarContainer>
				<SidebarInner>
					<SidebarContent>
						<Nav aria-label="Menu de navegação principal" role="menu" id="sidebar-navigation">
							{navigationItems.map(item => (
								<SidebarItem key={item.id} item={item} />
							))}
						</Nav>
					</SidebarContent>
				</SidebarInner>
			</SidebarContainer>
		</SidebarWrapper>
	);
};
