import type { IconType } from '@/icons';
import {
	FaBuilding,
	FaBullhorn,
	FaCalendarAlt,
	FaFileAlt,
	FaMoneyBillAlt,
	FaUsers,
	FaGear,
	IoIosSpeedometer,
} from '@/icons';

export interface NavigationTab {
	id: string;
	name: string;
	url: string;
	icon?: IconType;
}

const NAVIGATION_ITEMS: NavigationTab[] = [
	{
		id: 'dashboard',
		name: 'Painel',
		icon: IoIosSpeedometer,
		url: '/dashboard',
	},
	{
		id: 'customers',
		name: 'Clientes',
		icon: FaUsers,
		url: '/customers',
	},
	{
		id: 'agenda',
		name: 'Agenda',
		icon: FaCalendarAlt,
		url: '/agenda',
	},
	{
		id: 'financial',
		name: 'Financeiro',
		icon: FaMoneyBillAlt,
		url: '/financial',
	},
	{
		id: 'transactions',
		name: 'Relatórios',
		icon: FaFileAlt,
		url: '/transactions',
	},
	{
		id: 'marketing',
		name: 'Marketing',
		icon: FaBullhorn,
		url: '/marketing',
	},
	{
		id: 'settings',
		name: 'Configuração',
		icon: FaGear,
		url: '/settings',
	},
	{
		id: 'my-clinic',
		name: 'Minha clínica',
		icon: FaBuilding,
		url: '/my-clinic',
	},
];

export const useNavigationItems = (): NavigationTab[] => {
	return NAVIGATION_ITEMS;
};
