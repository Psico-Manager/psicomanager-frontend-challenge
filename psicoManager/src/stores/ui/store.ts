import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

import type { UIState } from './types';

export const useUIStore = create<UIState>()(
	subscribeWithSelector(set => ({
		favicon: '',
		setFavicon: (url: string) => set({ favicon: url }),

		navigationItems: [],
		setNavigationItems: items => set({ navigationItems: items }),
	})),
);

export const useFavicon = () => useUIStore(state => state.favicon);
export const useNavigationItems = () => useUIStore(state => state.navigationItems);
