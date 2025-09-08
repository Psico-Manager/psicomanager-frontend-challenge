import { Route, Routes } from 'react-router-dom';

import { RouteManager } from '@/components/RouteManager';

import { HomeRoutes } from './routes/Homepage';

export const RouteList = () => {
	return (
		<RouteManager>
			<Routes>
				<Route path="/*" element={<HomeRoutes />} />
			</Routes>
		</RouteManager>
	);
};
