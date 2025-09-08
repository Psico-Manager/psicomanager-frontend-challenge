import { useHasNavbar, useHasSidebarLeft } from '@/stores/router';
import type { ReactNode } from 'react';

import { Navbar } from '../Navbar';
import { SidebarLeft } from '../Sidebar';
import { ContentWrapper } from './styles';

interface LayoutProviderProps {
	children: ReactNode;
}

export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
	const hasNavbar = useHasNavbar();
	const hasSidebarLeft = useHasSidebarLeft();

	return (
		<>
			{hasNavbar && <Navbar />}
			{hasSidebarLeft && <SidebarLeft />}
			<ContentWrapper $hasNavbar={hasNavbar} $hasSidebarLeft={hasSidebarLeft}>
				{children}
			</ContentWrapper>
		</>
	);
};
