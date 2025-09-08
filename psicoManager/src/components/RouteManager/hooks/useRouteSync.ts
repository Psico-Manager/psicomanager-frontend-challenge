import { useNavigationItems } from '@/hooks';
import { useRouterStore } from '@/stores/router';
import { useUIStore } from '@/stores/ui';
import { useEffect } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';

import type { RouteManagerRouteProps } from '../Route';

export const useRouteSync = ({ title, hasNavbar, hasSidebarLeft, navigationPath }: RouteManagerRouteProps) => {
	const routerStore = useRouterStore();
	const uiStore = useUIStore();
	const navigationItems = useNavigationItems();

	const location = useLocation();
	const params = useParams();
	const [searchParams] = useSearchParams();

	useEffect(() => {
		routerStore.setTitle(title || '');
		routerStore.setHasNavbar(hasNavbar || false);
		routerStore.setHasSidebarLeft(hasSidebarLeft || false);
		routerStore.setNavigationPath(navigationPath || []);
	}, [title, hasNavbar, hasSidebarLeft, navigationPath]);

	useEffect(() => {
		routerStore.setLocation(location);
		routerStore.setParams(params);
		routerStore.setSearchParams(searchParams);
		uiStore.setNavigationItems(navigationItems);
	}, [location.pathname, location.search, params, searchParams, navigationItems]);
};
