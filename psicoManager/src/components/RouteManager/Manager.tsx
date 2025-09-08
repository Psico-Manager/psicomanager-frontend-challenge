import type { ReactNode } from 'react';

import { DocumentHead } from './DocumentHead';
import { LayoutProvider } from './LayoutProvider';

interface RouteManagerProps {
	children?: ReactNode;
}

export const RouteManager: React.FC<RouteManagerProps> = ({ children }) => {
	return (
		<>
			<DocumentHead />
			<LayoutProvider>{children}</LayoutProvider>
		</>
	);
};
