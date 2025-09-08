import type { ReactNode } from 'react';
import { Suspense } from 'react';

import { useRouteSync } from './hooks';

export interface RouteManagerRouteProps {
	title?: string;
	hasNavbar?: boolean;
	hasSidebarLeft?: boolean;
	navigationPath?: string[];
	hasSubNavbar?: boolean;
	fallbackClassName?: string;
	fallbackSize?: number;
	children?: ReactNode;
}

export const RouteManagerRoute: React.FC<RouteManagerRouteProps> = (props = {}) => {
	useRouteSync(props);

	return <Suspense fallback={<div>Loading...</div>}>{props.children}</Suspense>;
};
