import type { NavigationTab } from '@/hooks';

export interface UIState {
	favicon: string;
	setFavicon: (url: string) => void;
	navigationItems: NavigationTab[];
	setNavigationItems: (items: NavigationTab[]) => void;
}
