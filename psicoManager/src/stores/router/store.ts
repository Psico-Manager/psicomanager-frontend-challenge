import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

import type { RouterState } from './types';

export const useRouterStore = create<RouterState>()(
	subscribeWithSelector(set => ({
		title: '',
		setTitle: title => set({ title }),

		hasNavbar: false,
		setHasNavbar: hasNavbar => set({ hasNavbar }),

		hasSidebarLeft: false,
		setHasSidebarLeft: hasSidebarLeft => set({ hasSidebarLeft }),

		navigationPath: [],
		setNavigationPath: navigationPath => set({ navigationPath }),

		location: null,
		setLocation: location => set({ location }),

		params: {},
		setParams: params => set({ params }),

		searchParams: null,
		setSearchParams: searchParams => set({ searchParams }),
	})),
);

export const useRouterTitle = () => useRouterStore(state => state.title);
export const useHasNavbar = () => useRouterStore(state => state.hasNavbar);
export const useHasSidebarLeft = () => useRouterStore(state => state.hasSidebarLeft);
export const useNavigationPath = () => useRouterStore(state => state.navigationPath);
export const useRouterLocation = () => useRouterStore(state => state.location);
export const useRouterParams = () => useRouterStore(state => state.params);
export const useRouterSearchParams = () => useRouterStore(state => state.searchParams);
