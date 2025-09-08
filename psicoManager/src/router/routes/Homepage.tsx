import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { RouteManagerRoute } from '@/components/RouteManager';

const FinancialPage = lazy(() => import('@/pages/financial').then(module => ({ default: module.FinancialPage })));

export const HomeRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/financial" replace />} />

			<Route
				path="/financial"
				element={
					<RouteManagerRoute title="Financeiro" hasNavbar hasSidebarLeft>
						<FinancialPage />
					</RouteManagerRoute>
				}
			/>

			<Route path="/*" element={<Navigate to="/financial" replace />} />
		</Routes>
	);
};
