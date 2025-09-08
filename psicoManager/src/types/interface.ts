import type { Location, Params } from 'react-router-dom';

export interface RouterResponse {
	title: string;
	setTitle: (title: string) => void;
	hasNavbar: boolean;
	setHasNavbar: (hasNavbar: boolean) => void;
	hasSidebarLeft: boolean;
	setHasSidebarLeft: (hasSidebarLeft: boolean) => void;
	navigationPath: string[];
	setNavigationPath: (navigationPath: string[]) => void;
	location: Location | null;
	setLocation: (location: Location | null) => void;
	params: Params;
	setParams: (params: Params) => void;
	searchParams: URLSearchParams | null;
	setSearchParams: (searchParams: URLSearchParams | null) => void;
}
